import { useEffect, useMemo, useRef, useState } from 'react';
import { STYLE_SWINGS, legatoPlan, planGlide, planSeconds, type PluckPlan } from '../core/audio';
import { legatoText, type LegatoNote } from '../core/fretboard';
import { parseNote } from '../core/music';
import { beatSeconds, cellSeconds, clampBpm, swingDelay } from '../core/rhythm';
import { fill } from '../i18n';
import {
  legatoNeighbours,
  legatoTempoId,
  type LegatoDirection,
  type LegatoExercise,
  type LegatoFeel,
  type LegatoLabels,
  type LegatoLevel,
  type LegatoLevelId,
  type LegatoPhrase,
} from '../legato';
import { findConceptEntry } from '../lessons';
import { chordIn, findSession, resolveBackingKey } from '../sessions';
import { backingMidis } from '../sessions/voicing';
import { BarGrid } from './BarGrid';
import { useTheory } from './context';
import { Button, ChipGroup, OnOff, Tempo } from './controls';
import { Fretboard, type FretDot } from './Fretboard';
import { useNeckGeometry } from './geometry';
import { degreeText, posKey } from './keys';
import { countWord, SPEED_STEP } from './legatoView';
import { Link } from './Link';
import { PositionFrame } from './PositionFrame';
import { hrefFor } from './router';
import { BACKING_STRUM_SPREADS } from './sessions/strumSpeed';
import { Tab, type TabNote } from './Tab';
import { useBacking } from './useBacking';
import { useClock } from './useClock';
import { useStoredTempo } from './useStoredTempo';

type Labels = LegatoLabels;
type Sound = 'legato' | 'picked';

/** The notes as the chosen sound plays them: every note picked, for comparison, or as written. */
const soundNotes = (notes: readonly LegatoNote[], sound: Sound): readonly LegatoNote[] =>
  sound === 'legato' ? notes : notes.map((n) => ({ ...n, technique: 'pick' }));

/** Plans by the cell they start on. */
function plansByCell(notes: readonly LegatoNote[], perBeat: number): Map<number, PluckPlan[]> {
  const out = new Map<number, PluckPlan[]>();
  for (const plan of legatoPlan(notes, perBeat)) out.set(plan.cell, [...(out.get(plan.cell) ?? []), plan]);
  return out;
}

/** A picked note sounds as is; a legato line rings longer; a hammer from nowhere is softer. */
function sound(player: ReturnType<typeof useTheory>['player'], plan: PluckPlan, at: number, bpm: number, swing: number, perBeat: number) {
  const tone = plan.fretted ? 'fretted' : plan.notes > 1 ? 'legato' : 'pick';
  player.pluck(plan.midi, at, planSeconds(plan, bpm, swing, perBeat) * 0.95, planGlide(plan, bpm, swing, perBeat), plan.fretted ? 0.75 : 1, 'note', tone);
}

export function LegatoPage({ exercise, fromSession }: { exercise: LegatoExercise; fromSession?: string }) {
  const { ui, lang } = useTheory();
  const copy = exercise.copy[lang];
  const { prev, next } = legatoNeighbours(exercise.slug);
  const backSession = fromSession ? findSession(fromSession) : undefined;

  const [keyName, setKeyName] = useState(exercise.keys[0]!);
  const tonic = useMemo(() => parseNote(keyName), [keyName]);
  const [levelId, setLevelId] = useState<LegatoLevelId>(1);
  const level = exercise.levels[levelId - 1]!;
  const [direction, setDirection] = useState<LegatoDirection>(() => level.directions?.[0] ?? 'up');
  const [feel, setFeel] = useState<LegatoFeel>(() => level.feels?.[0] ?? 'straight');
  const [labels, setLabels] = useState<Labels>(exercise.defaultLabels ?? 'degrees');
  const [soundMode, setSoundMode] = useState<Sound>('legato');
  const [speedUp, setSpeedUp] = useState(false);
  const [seed, setSeed] = useState(0);

  const dir = level.directions?.includes(direction) ? direction : (level.directions?.[0] ?? 'up');
  const phrase = useMemo(() => exercise.phrase({ tonic, level: levelId, direction: dir, seed }), [exercise, tonic, levelId, dir, seed]);

  const suggestedSessions = exercise.sessions.map((slug) => findSession(slug)).filter((s): s is NonNullable<typeof s> => s !== undefined);
  const conceptEntries = (exercise.concepts ?? []).map((id) => findConceptEntry(id)).filter((e): e is NonNullable<typeof e> => e !== undefined);

  return (
    <main className="wrap">
      <section className="hero">
        <div className="controls">
          <Link href={hrefFor({ page: 'legato' })} className="back">
            {ui.legato.backToIndex}
          </Link>
          {backSession && (
            <Link href={hrefFor({ page: 'session', slug: backSession.slug })} className="back">
              {fill(ui.legato.backToSession, { title: backSession.copy[lang].title })}
            </Link>
          )}
        </div>
        <span className="eyebrow">{ui.legato.groups[exercise.group].title}</span>
        <h1>{copy.title}</h1>
        {copy.goal ? (
          <div className="prose">
            <span className="eyebrow">{ui.session.goalLabel}</span>
            <p className="lead">{copy.goal}</p>
          </div>
        ) : (
          <p className="lead">{copy.summary}</p>
        )}
        {suggestedSessions.length > 0 && (
          <p className="prose muted">
            {ui.legato.suggestedIn}
            {': '}
            {suggestedSessions.map((s, i) => (
              <span key={s.slug}>
                {i > 0 && ' · '}
                <Link href={hrefFor({ page: 'session', slug: s.slug })}>{s.copy[lang].title}</Link>
              </span>
            ))}
          </p>
        )}
        {conceptEntries.length > 0 && (
          <p className="prose muted">
            {ui.session.conceptsLabel}
            {': '}
            {conceptEntries.map((entry, i) => (
              <span key={entry.id}>
                {i > 0 && ' · '}
                <Link href={`${hrefFor({ page: 'concepts' })}#${entry.id}`}>{entry.copy[lang].name}</Link>
              </span>
            ))}
          </p>
        )}
      </section>

      {/* Part 1: How it works */}
      <section id="how-it-works" className="step">
        <div className="step-head prose">
          <h2>{ui.legato.howItWorksTitle}</h2>
        </div>
        <div className="text prose">
          {copy.howItWorks.map((block, i) =>
            typeof block === 'string' ? (
              <p key={i}>{block}</p>
            ) : (
              <ul key={i}>
                {block.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            ),
          )}
        </div>
      </section>

      {/* Parts 2 and 3 share the clock; a new level is a new drill with its own stored tempo. */}
      <LevelPractice
        key={`${exercise.slug}:${levelId}`}
        exercise={exercise}
        level={level}
        phrase={phrase}
        controls={{
          keyName,
          setKeyName,
          levelId,
          setLevelId: (l) => {
            setLevelId(l);
            const target = exercise.levels[l - 1]!;
            if (!target.feels?.includes(feel)) setFeel(target.feels?.[0] ?? 'straight');
          },
          direction: dir,
          setDirection,
          feel,
          setFeel,
          labels,
          setLabels,
          soundMode,
          setSoundMode,
          speedUp,
          setSpeedUp,
          newLick: exercise.newLick?.includes(levelId) ? () => setSeed((s) => s + 1) : undefined,
        }}
      />

      {/* Part 4: Apply on backing */}
      <section id="backing" className="step">
        <div className="step-head prose">
          <h2>{ui.legato.backingTitle}</h2>
        </div>
        <p className="prose">{copy.backingNote}</p>
        <LegatoBacking exercise={exercise} level={level} keyName={keyName} phrase={phrase} soundMode={soundMode} feel={feel} />
      </section>

      <nav className="lesson-nav" aria-label={ui.lessonNavLabel}>
        <div className="lesson-nav-links">
          {prev && (
            <Link href={hrefFor({ page: 'legatoExercise', slug: prev.slug })} className="lesson-nav-card prev">
              <span className="eyebrow">{ui.legato.prev}</span>
              <span className="lesson-title">{prev.copy[lang].title}</span>
            </Link>
          )}
          {next && (
            <Link href={hrefFor({ page: 'legatoExercise', slug: next.slug })} className="lesson-nav-card next">
              <span className="eyebrow">{ui.legato.next}</span>
              <span className="lesson-title">{next.copy[lang].title}</span>
            </Link>
          )}
        </div>
      </nav>
      <footer className="foot">{ui.lessonFooter}</footer>
    </main>
  );
}

interface Controls {
  keyName: string;
  setKeyName(k: string): void;
  levelId: LegatoLevelId;
  setLevelId(l: LegatoLevelId): void;
  direction: LegatoDirection;
  setDirection(d: LegatoDirection): void;
  feel: LegatoFeel;
  setFeel(f: LegatoFeel): void;
  labels: Labels;
  setLabels(l: Labels): void;
  soundMode: Sound;
  setSoundMode(s: Sound): void;
  speedUp: boolean;
  setSpeedUp(on: boolean): void;
  newLick?: () => void;
}

function LevelPractice({ exercise, level, phrase, controls: c }: { exercise: LegatoExercise; level: LegatoLevel; phrase: LegatoPhrase; controls: Controls }) {
  const { ui, lang, player } = useTheory();
  const copy = exercise.copy[lang];
  const { bpm, setBpm, nudge, best, step } = useStoredTempo(legatoTempoId(exercise.slug, level.level), level.bpm);
  const { notes, perBeat, cells } = phrase;
  const swing = perBeat === 2 && c.feel === 'shuffle' ? 1 : 0;
  const barCells = 4 * perBeat;
  const stepSec = cellSeconds(bpm, perBeat);
  const plans = useMemo(() => plansByCell(soundNotes(notes, c.soundMode), perBeat), [notes, c.soundMode, perBeat]);
  const rounds = useRef(0);

  const clock = useClock(cells, stepSec, (i, delay) => {
    step(i, cells, stepSec);
    if (i === 0) {
      if (rounds.current > 0 && c.speedUp) nudge((b) => (b >= level.goalBpm ? b : Math.min(level.goalBpm, clampBpm(b + SPEED_STEP))));
      rounds.current += 1;
    }
    if (i % perBeat === 0) player.click(i % barCells === 0, delay);
    const at = swing ? delay + swingDelay(i, swing, bpm) : delay;
    for (const plan of plans.get(i) ?? []) sound(player, plan, at, bpm, swing, perBeat);
  });
  const stop = () => {
    clock.stop();
    player.cancel();
  };
  const toggle = () => {
    if (clock.playing) return stop();
    rounds.current = 0;
    clock.toggle();
  };
  const change = <T,>(fn: (v: T) => void) => (v: T) => {
    stop();
    fn(v);
  };
  // Leaving the level (or the page) stops what it scheduled.
  useEffect(() => () => player.cancel(), [player]);

  const now = clock.current;
  const currentIdx = now === null ? -1 : notes.findIndex((n) => n.cell <= now && now < n.cell + n.cells);
  const current = currentIdx >= 0 ? notes[currentIdx] : undefined;
  const active = current ? [posKey(current)] : [];

  const targets = new Set((phrase.targets ?? []).map((i) => posKey(notes[i]!)));
  const dots = phrase.map.map(
    (n): FretDot => ({
      key: posKey(n),
      string: n.string,
      fret: n.fret,
      midi: n.midi,
      label: c.labels === 'degrees' ? degreeText(n.degree) : c.labels === 'notes' ? n.name : String(n.finger),
      tone: n.isTonic ? 'home' : 'plain',
      halo: targets.has(posKey(n)) || undefined,
    }),
  );
  const frets = [...phrase.map.map((n) => n.fret), ...phrase.frames.flatMap((f) => [f.minFret, f.maxFret])];
  const neckFrom = Math.max(0, Math.min(...frets) - 1);
  const geometry = useNeckGeometry(Math.max(neckFrom + 4, Math.max(...frets) + 1), { from: neckFrom });

  const picked = c.soundMode === 'picked';
  const columns = notes.map((n, i): TabNote[] => [
    {
      key: posKey(n),
      string: n.string,
      fret: n.fret,
      midi: n.midi,
      text: picked ? `${n.fret}${n.vibrato ? '~' : ''}` : legatoText(n, notes[i - 1]),
      picked: picked || n.technique === 'pick',
    },
  ]);
  const counts = notes.map((n) => countWord(n.cell, perBeat, ui.legato.counts));
  const barLines = notes.flatMap((n, i) => (i > 0 && Math.floor(n.cell / barCells) > Math.floor(notes[i - 1]!.cell / barCells) ? [i] : []));

  return (
    <>
      {/* Part 2: Fretboard map */}
      <section id="fretboard" className="step">
        <div className="step-head prose">
          <h2>{ui.legato.fretboardTitle}</h2>
        </div>
        <div className="board">
          <div className="controls">
            {exercise.keys.length > 1 && (
              <ChipGroup<string> label={ui.legato.key} items={exercise.keys.map((k) => ({ value: k, text: k }))} value={c.keyName} onChange={change(c.setKeyName)} />
            )}
            <ChipGroup<Labels>
              label={ui.legato.labels}
              items={[
                { value: 'degrees', text: ui.legato.degrees },
                { value: 'notes', text: ui.legato.notes },
                { value: 'fingers', text: ui.legato.fingers },
              ]}
              value={c.labels}
              onChange={c.setLabels}
            />
          </div>
          <div className="legend">
            <span>
              <i className="swatch home" />
              {ui.legato.legendRoot}
            </span>
            <span>
              <i className="swatch plain" />
              {ui.legato.legendNote}
            </span>
            {targets.size > 0 && (
              <span>
                <i className="swatch halo" />
                {ui.legato.legendTarget}
              </span>
            )}
          </div>
          <Fretboard geometry={geometry} dots={dots} active={active} label={fill(ui.legato.fretboardLabel, { title: copy.title })}>
            {phrase.frames.map((f, i) => (
              <PositionFrame key={i} g={geometry} span={f} on={current !== undefined && current.fret >= f.minFret && current.fret <= f.maxFret} />
            ))}
          </Fretboard>
          <p className="caption" aria-live="polite">
            {copy.fretboardNote}
          </p>
        </div>
      </section>

      {/* Part 3: Rhythm pattern & tab */}
      <section id="pattern" className="step">
        <div className="step-head prose">
          <h2>{ui.legato.patternTitle}</h2>
        </div>
        <div className="board">
          <div className="controls">
            <ChipGroup<LegatoLevelId>
              label={ui.legato.level}
              items={exercise.levels.map((l) => ({ value: l.level, text: ui.legato.levels[l.level] }))}
              value={level.level}
              onChange={change(c.setLevelId)}
            />
            {(level.directions?.length ?? 0) > 1 && (
              <ChipGroup<LegatoDirection>
                label={ui.legato.direction}
                items={level.directions!.map((d) => ({ value: d, text: ui.legato.directions[d] }))}
                value={c.direction}
                onChange={change(c.setDirection)}
              />
            )}
            {level.subdivision === 2 && (level.feels?.length ?? 0) > 1 && (
              <ChipGroup<LegatoFeel>
                label={ui.legato.feel}
                items={level.feels!.map((f) => ({ value: f, text: ui.legato.feels[f] }))}
                value={c.feel}
                onChange={change(c.setFeel)}
              />
            )}
            <ChipGroup<Sound>
              label={ui.legato.sound}
              items={[
                { value: 'legato', text: ui.legato.sounds.legato },
                { value: 'picked', text: ui.legato.sounds.picked },
              ]}
              value={c.soundMode}
              onChange={change(c.setSoundMode)}
            />
          </div>
          <p className="prose muted">
            {fill(ui.legato.goal, { bpm: level.goalBpm })}
            {' · '}
            {copy.levels[level.level - 1]}
          </p>
          <div className="controls">
            <Button onClick={toggle}>{clock.playing ? ui.session.stop : ui.session.start}</Button>
            {c.newLick && <Button onClick={() => change(() => c.newLick!())(undefined)}>{ui.legato.newLick}</Button>}
            <Tempo label={ui.legato.tempo} text={fill(ui.legato.bpm, { bpm })} bpm={bpm} onChange={setBpm} best={best} />
            <OnOff label={ui.legato.speedUp} on={ui.legato.on} off={ui.legato.off} value={c.speedUp} onChange={c.setSpeedUp} />
          </div>
          <Tab columns={columns} counts={counts} barLines={barLines} label={fill(ui.legato.tabLabel, { title: copy.title })} active={active} column={currentIdx >= 0 ? currentIdx : null} />
          <p className="caption" aria-live="polite">
            {copy.patternNote}
          </p>
        </div>
      </section>
    </>
  );
}

/** Part 4: the exercise's backing in the page's key, with the level's line over it (or not). */
function LegatoBacking({
  exercise,
  level,
  keyName,
  phrase,
  soundMode,
  feel,
}: {
  exercise: LegatoExercise;
  level: LegatoLevel;
  keyName: string;
  phrase: LegatoPhrase;
  soundMode: Sound;
  feel: LegatoFeel;
}) {
  const { ui, lang, player } = useTheory();
  const [bpm, setBpm] = useState(exercise.backing.bpm);
  const [withLine, setWithLine] = useState(true);
  const style = level.backingStyle ?? exercise.backing.style;
  const strums = style === 'strum' || style === 'comp';
  const bars = useMemo(() => {
    const key = resolveBackingKey(keyName, exercise.backing.mode);
    return exercise.backing.bars.map((spec) => {
      const { roman, symbol, chord } = chordIn(key, spec);
      return { degree: roman, symbol, chord, midis: strums ? backingMidis(chord) : undefined };
    });
  }, [keyName, exercise.backing, strums]);
  const { perBeat } = phrase;
  const barCells = 4 * perBeat;
  const phraseBars = phrase.cells / barCells;
  const startBar = phrase.startBar;
  const loops = startBar === undefined && bars.length % phraseBars === 0;
  const swing = STYLE_SWINGS[style] || (perBeat === 2 && feel === 'shuffle') ? 1 : 0;
  const plans = useMemo(() => plansByCell(soundNotes(phrase.notes, soundMode), perBeat), [phrase.notes, soundMode, perBeat]);

  const backing = useBacking(
    bars,
    style,
    bpm,
    withLine
      ? ({ bar, eighth, delay }) => {
          const at = bar - (startBar ?? 0);
          if (at < 0 || (!loops && at >= phraseBars)) return;
          const start = (at % phraseBars) * barCells;
          if (perBeat === 2) {
            const noteAt = swing ? delay + swingDelay(eighth, swing, bpm) : delay;
            for (const plan of plans.get(start + eighth) ?? []) sound(player, plan, noteAt, bpm, swing, 2);
            return;
          }
          if (eighth % 2 !== 0) return;
          const beat = eighth / 2;
          for (let k = 0; k < perBeat; k++) {
            const offset = (k / perBeat) * beatSeconds(bpm);
            for (const plan of plans.get(start + beat * perBeat + k) ?? []) sound(player, plan, delay + offset, bpm, 0, perBeat);
          }
        }
      : undefined,
    true,
    strums ? BACKING_STRUM_SPREADS.medium : undefined,
  );
  useEffect(() => () => player.cancel(), [player]);
  const stopThen = <T,>(fn: (v: T) => void) => (v: T) => {
    backing.stop();
    player.cancel();
    fn(v);
  };
  // A new key, level or lick changes the line under the backing: stop rather than jump.
  const shown = useRef(phrase);
  useEffect(() => {
    if (shown.current === phrase) return;
    shown.current = phrase;
    backing.stop();
    player.cancel();
  }, [phrase, backing, player]);

  return (
    <div className="board">
      <div className="controls">
        <Button
          onClick={() => {
            if (backing.playing) player.cancel();
            backing.toggle();
          }}
        >
          {backing.playing ? ui.session.stop : ui.session.play}
        </Button>
        <Tempo bpm={bpm} onChange={setBpm} />
        <OnOff label={ui.legato.withLine} on={ui.legato.on} off={ui.legato.off} value={withLine} onChange={stopThen(setWithLine)} />
      </div>
      <BarGrid bars={bars} current={backing.bar} label={fill(ui.legato.backingLabel, { title: exercise.copy[lang].title })} />
    </div>
  );
}
