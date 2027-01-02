/**
 * Part 5 of a legato page: Spot the slip. A short window of the level's line plays at the level's
 * start tempo, most rounds with one slip in it; the learner taps the tab note where it happened or
 * says it was clean. The score lasts for the visit (nothing is stored). All the rules are in
 * `legato/slip.ts`; this draws the round and plays it through `legatoPlan()`.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { int, type Rng } from '@shared/core/rng';
import { legatoText, type LegatoNote } from '../core/fretboard';
import { cellSeconds, swingDelay } from '../core/rhythm';
import { fill } from '../i18n';
import {
  judgeSlip,
  slipQuestion,
  slipWindow,
  withSlip,
  type LegatoExercise,
  type LegatoLevel,
  type LegatoPhrase,
  type Slip,
  type SlipAnswer,
  type SlipWindow,
} from '../legato';
import { useTheory } from './context';
import { Button } from './controls';
import { countWord, plansByCell, sound } from './legatoView';
import { Tab, type TabNote } from './Tab';
import { useClock } from './useClock';
import { nextScore, NO_SCORE, type QuizScore } from './useQuizScore';

interface Round {
  readonly window: SlipWindow;
  /** The slip in this round, or null for a clean round. */
  readonly slip: Slip | null;
  /** Index of the window's first note in the phrase, and how many notes it holds. */
  readonly first: number;
  readonly count: number;
  /** The learner has listened at least once: answering opens. */
  readonly heard: boolean;
  readonly answer: SlipAnswer | null;
}

/** A round in a window that can slip. `previous` is the last round's slip (null if it was clean). */
function newRound(phrase: LegatoPhrase, level: LegatoLevel, rng: Rng, previous?: Slip | null): Round {
  const window = slipWindow(phrase, level, int(rng, 0, 999))!;
  const slip = slipQuestion(phrase, window, rng, previous);
  const first = phrase.notes.findIndex((n) => n.cell >= window.from);
  const count = phrase.notes.filter((n) => n.cell >= window.from && n.cell < window.to).length;
  return { window, slip, first, count, heard: false, answer: null };
}

interface Props {
  readonly exercise: LegatoExercise;
  readonly level: LegatoLevel;
  readonly phrase: LegatoPhrase;
  /** 'shuffle' swings a line of eighths, as in Part 3. */
  readonly feel: 'straight' | 'shuffle';
  /** Identifies the phrase: a new key, level, direction or lick starts a new round. */
  readonly roundKey: string;
  /** The random source of the rounds; tests pass a seeded one. */
  readonly rng?: Rng;
}

export function LegatoSlip(props: Props) {
  const { ui } = useTheory();
  const [score, setScore] = useState<QuizScore>(NO_SCORE);
  // Every exercise has a window at every level; a line that has none simply offers no round.
  if (!slipWindow(props.phrase, props.level, 0)) return null;
  return (
    <section id="slip" className="step">
      <div className="step-head prose">
        <h2>{ui.legato.slipTitle}</h2>
      </div>
      <p className="prose">{ui.legato.slipIntro}</p>
      <SlipRound key={props.roundKey} {...props} score={score} onScore={(right) => setScore((s) => nextScore(s, right))} />
    </section>
  );
}

/** Plays the window's notes (one version, or several with a beat between) on a clock of its own. */
function useWindowPlayer(versions: readonly (readonly LegatoNote[])[], w: SlipWindow, perBeat: number, swing: number) {
  const { player } = useTheory();
  const plans = useMemo(() => versions.map((v) => plansByCell(v, perBeat)), [versions, perBeat]);
  const length = w.to - w.from;
  const pass = length + perBeat;
  const barCells = 4 * perBeat;
  const clock = useClock(versions.length * pass - perBeat, cellSeconds(w.bpm, perBeat), (i, delay) => {
    const v = Math.floor(i / pass);
    const local = i - v * pass;
    if (local % perBeat === 0) player.click(local < length && (w.from + local) % barCells === 0, delay);
    if (local >= length) return;
    const at = swing ? delay + swingDelay(w.from + local, swing, w.bpm) : delay;
    for (const plan of plans[v]?.get(w.from + local) ?? []) sound(player, plan, at, w.bpm, swing, perBeat);
  });
  const now = clock.current;
  /** Which version is sounding: its index, or null between them and when stopped. */
  const version = now === null || now % pass >= length ? null : Math.floor(now / pass);
  return { clock, version };
}

function SlipRound({ exercise, level, phrase, feel, rng, score, onScore }: Props & { score: QuizScore; onScore(right: boolean): void }) {
  const { ui, lang, player } = useTheory();
  const rngRef = useRef(rng ?? Math.random);
  const [round, setRound] = useState(() => newRound(phrase, level, rngRef.current));
  const { window: w, slip, first, count } = round;
  const { perBeat } = phrase;
  const swing = perBeat === 2 && feel === 'shuffle' ? 1 : 0;

  const written = useMemo(() => phrase.notes.slice(first, first + count), [phrase, first, count]);
  const played = useMemo(() => withSlip(phrase.notes, slip).slice(first, first + count), [phrase, slip, first, count]);
  const listenVersions = useMemo(() => [played], [played]);
  // After a wrong answer: the version with the slip, then the clean one (a clean round has only one).
  const replayVersions = useMemo(() => (slip ? [played, written] : [written]), [slip, played, written]);
  const listen = useWindowPlayer(listenVersions, w, perBeat, swing);
  const replay = useWindowPlayer(replayVersions, w, perBeat, swing);
  const playing = listen.clock.playing || replay.clock.playing;

  const stop = () => {
    listen.clock.stop();
    replay.clock.stop();
    player.cancel();
  };
  useEffect(() => () => player.cancel(), [player]);

  const onListen = () => {
    if (playing) return stop();
    setRound((r) => ({ ...r, heard: true }));
    listen.clock.toggle();
  };
  const answer = (a: SlipAnswer) => {
    if (!round.heard || round.answer !== null) return;
    stop();
    const right = judgeSlip(slip, a);
    setRound({ ...round, answer: a });
    onScore(right);
    if (!right) replay.clock.toggle();
  };
  const onNext = () => {
    stop();
    setRound(newRound(phrase, level, rngRef.current, slip));
  };

  const answered = round.answer !== null;
  const right = answered && judgeSlip(slip, round.answer!);
  const columns = written.map((n, k): TabNote[] => [
    {
      key: `s${first + k}`,
      string: n.string,
      fret: n.fret,
      midi: n.midi,
      text: legatoText(n, phrase.notes[first + k - 1]),
      picked: n.technique === 'pick',
    },
  ]);
  const counts = written.map((n) => countWord(n.cell, perBeat, ui.legato.counts));

  const message = !round.heard
    ? ui.legato.slipPrompt
    : !answered
      ? ui.legato.slipAsk
      : slip
        ? fill(right ? ui.legato.slipRightSlip : ui.legato.slipWrongSlip, { kind: ui.legato.slipKinds[slip.kind], n: slip.index - first + 1 })
        : right
          ? ui.legato.slipRightClean
          : ui.legato.slipWrongClean;
  const heard = replay.version === null ? undefined : replay.version === 0 && slip ? ui.legato.slipVersionSlip : ui.legato.slipVersionClean;

  return (
    <div className="board">
      <div className="controls">
        <Button onClick={onListen}>{playing ? ui.session.stop : ui.legato.slipListen}</Button>
        <Button onClick={() => answer('clean')} disabled={!round.heard || answered}>
          {ui.legato.slipClean}
        </Button>
        <Button onClick={onNext} disabled={!answered}>
          {ui.legato.slipNext}
        </Button>
      </div>
      <Tab
        columns={columns}
        counts={counts}
        label={fill(ui.legato.slipTabLabel, { title: exercise.copy[lang].title })}
        active={answered && slip ? [`s${slip.index}`] : []}
        onNote={(_, column) => answer(first + column)}
      />
      <p className="caption" aria-live="polite">
        {heard ? `${message} · ${heard}` : message}
      </p>
      {score.total > 0 && (
        <p className="muted small">{`${fill(ui.session.roundsRight, { right: score.right, total: score.total })} · ${fill(ui.session.streakCount, { streak: score.streak })}`}</p>
      )}
    </div>
  );
}
