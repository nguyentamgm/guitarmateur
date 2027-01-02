/**
 * Part 6 of a legato page: Echo the line. A short window of the level's line plays at the level's
 * start tempo (the same window as Spot the slip, with no slip in it) and the learner taps the same
 * notes back on the tab, in order. A wrong note replays the model once and the echo goes on from the
 * note that was wrong (the notes already right stay right); a round counts as right when it was
 * echoed without a miss. The score lasts for the visit (nothing is
 * stored). The rules are in `legato/echo.ts`; this draws the round and plays it through `legatoPlan()`.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { int, type Rng } from '@shared/core/rng';
import { legatoText } from '../core/fretboard';
import { fill } from '../i18n';
import { judgeEcho, slipWindow, windowNotes, type LegatoExercise, type LegatoLevel, type LegatoPhrase, type SlipWindow } from '../legato';
import { useTheory } from './context';
import { Button } from './controls';
import { countWord } from './legatoView';
import { Tab, type TabNote } from './Tab';
import { nextScore, NO_SCORE, type QuizScore } from './useQuizScore';
import { useWindowPlayer } from './useWindowPlayer';

interface Round {
  readonly window: SlipWindow;
  /** Phrase indexes of the window's notes, in order. */
  readonly notes: readonly number[];
  /** The learner has listened at least once: tapping opens. */
  readonly heard: boolean;
  /** How many notes of the echo are right so far. */
  readonly done: number;
  /** The echo had a wrong note: it is no longer right on the first try. */
  readonly missed: boolean;
  /** The last tap was wrong. */
  readonly wrong: boolean;
  readonly finished: boolean;
}

/** A round in a window that can slip, not the previous round's window when there is another. */
function newRound(phrase: LegatoPhrase, level: LegatoLevel, rng: Rng, previous?: SlipWindow): Round {
  const seed = int(rng, 0, 999);
  let window = slipWindow(phrase, level, seed)!;
  if (previous && window.from === previous.from) window = slipWindow(phrase, level, seed + 1)!;
  return { window, notes: windowNotes(phrase, window), heard: false, done: 0, missed: false, wrong: false, finished: false };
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

export function LegatoEcho(props: Props) {
  const { ui } = useTheory();
  const [score, setScore] = useState<QuizScore>(NO_SCORE);
  if (!slipWindow(props.phrase, props.level, 0)) return null;
  return (
    <section id="echo" className="step">
      <div className="step-head prose">
        <h2>{ui.legato.echoTitle}</h2>
      </div>
      <p className="prose">{ui.legato.echoIntro}</p>
      <EchoRound key={props.roundKey} {...props} score={score} onScore={(right) => setScore((s) => nextScore(s, right))} />
    </section>
  );
}

function EchoRound({ exercise, level, phrase, feel, rng, score, onScore }: Props & { score: QuizScore; onScore(right: boolean): void }) {
  const { ui, lang, player } = useTheory();
  const rngRef = useRef(rng ?? Math.random);
  const [round, setRound] = useState(() => newRound(phrase, level, rngRef.current));
  const { window: w, notes: expected, done } = round;
  const { perBeat } = phrase;
  const swing = perBeat === 2 && feel === 'shuffle' ? 1 : 0;

  const written = useMemo(() => expected.map((i) => phrase.notes[i]!), [phrase, expected]);
  const versions = useMemo(() => [written], [written]);
  // The model plays once (no loop): on Listen, and again after a wrong note, on a clock of its own.
  const listen = useWindowPlayer(versions, w, perBeat, swing, false);
  const replay = useWindowPlayer(versions, w, perBeat, swing, false);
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
  const tap = (column: number) => {
    if (!round.heard || round.finished) return;
    // Tapping over the model ends it: the learner's turn. A tap's own pluck is left to ring.
    if (playing) stop();
    const step = judgeEcho(expected, done, expected[column]!);
    if (step === 'wrong') {
      // The notes already echoed stay right: the learner goes on from the note that was wrong.
      setRound({ ...round, missed: true, wrong: true });
      // Replay the model once, on the clock that is not playing (a toggle on a playing one stops it).
      (listen.clock.playing ? replay.clock : replay.clock.playing ? listen.clock : replay.clock).toggle();
      return;
    }
    setRound({ ...round, done: done + 1, wrong: false, finished: step === 'done' });
    if (step === 'done') onScore(!round.missed);
  };
  const onNext = () => {
    stop();
    setRound(newRound(phrase, level, rngRef.current, w));
  };

  const columns = written.map((n, k): TabNote[] => [
    {
      key: `e${expected[k]}`,
      string: n.string,
      fret: n.fret,
      midi: n.midi,
      text: legatoText(n, phrase.notes[expected[k]! - 1]),
      picked: n.technique === 'pick',
    },
  ]);
  const counts = written.map((n) => countWord(n.cell, perBeat, ui.legato.counts));
  const total = expected.length;

  const message = !round.heard
    ? ui.legato.echoPrompt
    : round.finished
      ? fill(round.missed ? ui.legato.echoRightLate : ui.legato.echoRight, { total })
      : round.wrong
        ? ui.legato.echoWrong
        : fill(ui.legato.echoAsk, { done, total });

  return (
    <div className="board">
      <div className="controls">
        <Button onClick={onListen}>{playing ? ui.session.stop : ui.legato.echoListen}</Button>
        <Button onClick={onNext} disabled={!round.finished}>
          {ui.legato.echoNext}
        </Button>
      </div>
      <Tab
        columns={columns}
        label={fill(ui.legato.echoTabLabel, { title: exercise.copy[lang].title })}
        counts={counts}
        active={expected.slice(0, done).map((i) => `e${i}`)}
        onNote={(_, column) => tap(column)}
      />
      <p className="caption" aria-live="polite">
        {message}
      </p>
      {score.total > 0 && (
        <p className="muted small">{`${fill(ui.session.roundsRight, { right: score.right, total: score.total })} · ${fill(ui.session.streakCount, { streak: score.streak })}`}</p>
      )}
    </div>
  );
}
