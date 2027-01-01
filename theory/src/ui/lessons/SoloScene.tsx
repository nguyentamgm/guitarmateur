/** The six scenes of "Soloing over the changes". Backings, boxes, targets and phrases come from lessons/solo. */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { EIGHTHS_PER_BAR, seededRandom } from '../../core/audio';
import { LICK_EIGHTHS, SCALES, format, sameNote, type DegreeLabel, type NoteName, type ScaleId } from '../../core/music';
import { cellSeconds } from '../../core/rhythm';
import { fill } from '../../i18n';
import {
  BACKINGS,
  BACKING_IDS,
  EAR_BPM,
  EAR_KEYS,
  EAR_TONIC,
  PHRASE_BARS,
  SOLO_FRETS,
  backingBars,
  backingKeys,
  backingWindow,
  barOf,
  earQuestion,
  earWindow,
  guideLine,
  judgeEar,
  fixLandings,
  landings,
  nearestStep,
  outsideNotes,
  phrase,
  phraseRole,
  recordNote,
  soloWindow,
  takeSummary,
  toneIn,
  uniqueChords,
  wrongScale,
  type BackingBar,
  type BackingId,
  type EarBars,
  type EarNote,
  type SceneCopy,
  type SoloNote,
  type SoloWindow,
  type StepId,
  type TakeNote,
} from '../../lessons/solo';
import { BarGrid, type BarMark } from '../BarGrid';
import { useTheory } from '../context';
import { useQuizScore } from '../useQuizScore';
import { TrainerLink } from '../TrainerLink';
import { Button, ChipGroup, KeyFinder, OnOff, Tempo } from '../controls';
import { Fretboard, type FretDot } from '../Fretboard';
import { useNeckGeometry } from '../geometry';
import { degreeText, posKey } from '../keys';
import { Tab, type TabNote } from '../Tab';
import { useBacking, type Backing } from '../useBacking';
import { useClock } from '../useClock';
import { forgetTakeParam, initialTake, storeTake, takeLink } from '../savedTake';
import { loadTempo, saveTempo } from '../tempos';

export function SoloScene({
  step,
  copy,
  inSession = false,
}: {
  step: StepId;
  copy: SceneCopy;
  inSession?: boolean;
}) {
  switch (step) {
    case 'scale':
      return <ScaleScene copy={copy} inSession={inSession} />;
    case 'tones':
      return <TonesScene copy={copy} />;
    case 'guide':
      return <GuideScene copy={copy} />;
    case 'phrase':
      return <PhraseScene copy={copy} />;
    case 'ear':
      return <EarScene copy={copy.ear} />;
    case 'record':
      return <RecordScene copy={copy} />;
  }
}

const useNeck = () => useNeckGeometry(SOLO_FRETS, { fretWidth: 46 });

/** Where each backing's tempo is remembered, shared by every step that plays it. */
const backingTempo = (id: BackingId) => loadTempo(`solo-${id}`, BACKINGS[id].bpm).last;

/**
 * The backing, key and tempo a scene plays: picking a backing resets its key, and its tempo to the
 * one last set for it. A tempo the learner sets is remembered; one from a shared take is not.
 */
function useBackingChoice(initial?: { readonly id: BackingId; readonly tonic: NoteName; readonly bpm: number }) {
  const [id, setId] = useState<BackingId>(initial?.id ?? 'blues');
  const [tonic, setTonic] = useState<NoteName>(initial?.tonic ?? BACKINGS.blues.tonic);
  const [bpm, setLocalBpm] = useState(() => initial?.bpm ?? backingTempo('blues'));
  const bars = useMemo(() => backingBars(id, tonic), [id, tonic]);
  const box = useMemo(() => backingWindow(id, tonic), [id, tonic]);
  const choose = (next: BackingId) => {
    setId(next);
    setTonic(BACKINGS[next].tonic);
    setLocalBpm(backingTempo(next));
  };
  const setBpm = (next: number) => setLocalBpm(saveTempo(`solo-${id}`, (t) => ({ ...t, last: next }), BACKINGS[id].bpm).last);
  return { id, tonic, setTonic, bpm, setBpm, bars, box, choose };
}
type BackingChoice = ReturnType<typeof useBackingChoice>;

function BackingControls({ copy, choice, backing, children, hidePlay = false }: { copy: SceneCopy; choice: BackingChoice; backing: Backing; children?: ReactNode; hidePlay?: boolean }) {
  const change = (fn: () => void) => {
    backing.stop();
    fn();
  };
  return (
    <>
      <div className="controls">
        <ChipGroup<BackingId>
          label={copy.backing}
          items={BACKING_IDS.map((b) => ({ value: b, text: copy.backings[b] }))}
          value={choice.id}
          onChange={(b) => change(() => choice.choose(b))}
        />
      </div>
      <KeyFinder keys={backingKeys(choice.id)} label={copy.key} value={choice.tonic} onChange={(k) => change(() => choice.setTonic(k))} />
      <div className="controls">
        {!hidePlay && <Button onClick={backing.toggle}>{backing.playing ? copy.stop : copy.play}</Button>}
        <Tempo label={copy.tempo} text={fill(copy.bpm, { bpm: choice.bpm })} bpm={choice.bpm} onChange={choice.setBpm} />
        {children}
      </div>
    </>
  );
}

const scaleName = (copy: SceneCopy, scale: ScaleId, tonic: NoteName) => fill(copy.scales[scale] ?? '{root}', { root: format(tonic) });

/** A note of the box: its scale degree, the home note marked, added notes (blue note, 4 and 7) set apart. */
function scaleDot(n: SoloNote, minor: boolean): FretDot {
  return {
    key: posKey(n),
    string: n.string,
    fret: n.fret,
    midi: n.midi,
    label: degreeText(n.degree),
    tone: n.isTonic ? (minor ? 'home' : 'homeMajor') : n.isAdded ? (minor ? 'blue' : 'soft') : 'plain',
  };
}
const isMinorScale = (w: SoloWindow) => SCALES[w.scale].quality === 'minor';

/** A note of the box, dimmed and unlabelled: the background a target stands out from. */
const quietDot = (n: SoloNote): FretDot => ({ key: posKey(n), string: n.string, fret: n.fret, midi: n.midi, dim: true });

// --- Step 1 ---

function ScaleScene({ copy, inSession = false }: { copy: SceneCopy; inSession?: boolean }) {
  const c = copy.scale;
  const g = useNeck();
  const choice = useBackingChoice();
  const [wrong, setWrong] = useState(false);
  const backing = useBacking(choice.bars, BACKINGS[choice.id].style, choice.bpm);
  const scale = wrong ? wrongScale(choice.id) : BACKINGS[choice.id].scale;
  const wrongBox = useMemo(() => soloWindow(choice.tonic, wrongScale(choice.id)), [choice.tonic, choice.id]);
  const box = wrong ? wrongBox : choice.box;
  const name = scaleName(copy, scale, choice.tonic);
  const caption = !wrong
    ? `${box.minFret === 0 ? fill(c.captionOpen, { scale: name }) : fill(c.caption, { scale: name, fret: box.minFret })} ${c.styles[choice.id]}`
    : choice.id === 'blues'
      ? fill(c.wrongBlues, { scale: name })
      : fill(c.wrongCaption, { scale: name, notes: outsideNotes(choice.id, choice.tonic).join(', ') });

  return (
    <div className="board">
      <BackingControls copy={copy} choice={choice} backing={backing}>
        <ChipGroup<'right' | 'wrong'>
          label={c.choice}
          items={[
            { value: 'right', text: c.right },
            { value: 'wrong', text: c.wrong },
          ]}
          value={wrong ? 'wrong' : 'right'}
          onChange={(v) => setWrong(v === 'wrong')}
        />
      </BackingControls>
      <Fretboard geometry={g} dots={box.notes.map((n) => scaleDot(n, isMinorScale(box)))} box={box} label={fill(copy.neck, { scale: name })} />
      <BarGrid label={copy.grid} bars={choice.bars} current={backing.bar} />
      <p className="caption" aria-live="polite">
        {caption}
      </p>
      {!inSession && (
        <TrainerLink
          trainerKey={{ tonic: choice.tonic, scale: BACKINGS[choice.id].scale }}
          chords={choice.bars.map((b) => b.chord)}
          tempoBpm={choice.bpm}
          swing={BACKINGS[choice.id].style === 'shuffle'}
          progressionKey={`${format(choice.tonic)} ${choice.id}`}
        />
      )}
    </div>
  );
}

// --- Step 2 ---

/** "D (1), A (5), C (♭7)": the chord tones in the box, in the chord's order. */
function toneList(box: SoloWindow, bar: BackingBar): string {
  const seen = new Map<string, DegreeLabel>();
  for (const n of box.notes) {
    const d = toneIn(n, bar.chord);
    if (d && !seen.has(n.name)) seen.set(n.name, d);
  }
  const order = (d: string) => Number(d.replace(/\D/g, ''));
  return [...seen]
    .sort((a, b) => order(a[1]) - order(b[1]))
    .map(([name, d]) => `${name} (${degreeText(d)})`)
    .join(', ');
}

function TonesScene({ copy }: { copy: SceneCopy }) {
  const c = copy.tones;
  const g = useNeck();
  const choice = useBackingChoice();
  const [picked, setPicked] = useState(0);
  const backing = useBacking(choice.bars, BACKINGS[choice.id].style, choice.bpm);
  const chords = uniqueChords(choice.bars);
  const pick = (b: BackingId) => {
    setPicked(0);
    choice.choose(b);
  };
  const bar = backing.bar === null ? chords[Math.min(picked, chords.length - 1)]! : choice.bars[backing.bar]!;
  const dots = choice.box.notes.map((n): FretDot => {
    const d = toneIn(n, bar.chord);
    return d ? { ...quietDot(n), dim: false, label: degreeText(d), tone: d === '1' ? 'home' : 'plain' } : quietDot(n);
  });
  const tones = toneList(choice.box, bar);
  const name = scaleName(copy, BACKINGS[choice.id].scale, choice.tonic);

  return (
    <div className="board">
      <BackingControls copy={copy} choice={{ ...choice, choose: pick }} backing={backing}>
        <ChipGroup
          label={c.chord}
          items={chords.map((b, i) => ({ value: i, text: b.symbol }))}
          value={backing.bar === null ? picked : chords.findIndex((b) => b.symbol === bar.symbol)}
          onChange={(i) => {
            backing.stop();
            setPicked(i);
          }}
        />
      </BackingControls>
      <Fretboard geometry={g} dots={dots} box={choice.box} label={fill(copy.neck, { scale: name })} />
      <BarGrid label={copy.grid} bars={choice.bars} current={backing.bar} />
      <p className="caption" aria-live="polite">
        {backing.bar === null ? fill(c.caption, { symbol: bar.symbol, tones }) : fill(c.playing, { n: backing.bar + 1, symbol: bar.symbol, tones })}
      </p>
    </div>
  );
}

// --- Step 3 ---

const isThird = (d: string) => d === '3' || d === 'b3';

function GuideScene({ copy }: { copy: SceneCopy }) {
  const c = copy.guide;
  const g = useNeck();
  const choice = useBackingChoice();
  const { player } = useTheory();
  const [withLine, setWithLine] = useState(true);
  const line = useMemo(() => guideLine(choice.box, choice.bars), [choice.box, choice.bars]);
  const backing = useBacking(choice.bars, BACKINGS[choice.id].style, choice.bpm, ({ bar, eighth, at, seconds }) => {
    if (withLine && eighth === 0) player.pluck(line[bar]!.note.midi, at, seconds(EIGHTHS_PER_BAR) * 0.95);
  });
  const at = backing.bar ?? 0;
  const now = line[at]!;
  const lineKeys = new Set(line.map((x) => posKey(x.note)));
  const dots = choice.box.notes.map((n): FretDot =>
    lineKeys.has(posKey(n)) ? { ...quietDot(n), dim: false, label: n.name, tone: posKey(n) === posKey(now.note) ? 'home' : 'soft' } : quietDot(n),
  );
  // The line as it moves: a run of bars on one target counts once.
  const moves = line.filter((x, i) => i === 0 || posKey(x.note) !== posKey(line[i - 1]!.note));
  const fields = { n: at + 1, symbol: now.bar.symbol, name: now.note.name, degree: degreeText(now.degree) };
  const name = scaleName(copy, BACKINGS[choice.id].scale, choice.tonic);

  return (
    <div className="board">
      <BackingControls copy={copy} choice={choice} backing={backing}>
        <OnOff label={c.withLine} on={c.on} off={c.off} value={withLine} onChange={setWithLine} />
      </BackingControls>
      <Fretboard geometry={g} dots={dots} box={choice.box} active={[posKey(now.note)]} label={fill(copy.neck, { scale: name })}>
        <polyline className="guideline" points={moves.map((x) => `${g.x(x.note.fret)},${g.y(x.note.string)}`).join(' ')} />
      </Fretboard>
      <BarGrid label={copy.grid} bars={choice.bars} current={backing.bar} />
      <p className="caption" aria-live="polite">
        {fill(isThird(now.degree) ? c.caption : c.fallback, fields)} {fill(c.line, { line: moves.map((x) => x.note.name).join(' – ') })}
      </p>
    </div>
  );
}

// --- Step 4 ---

const newSeed = () => Math.floor(Math.random() * 2 ** 31);

function PhraseScene({ copy }: { copy: SceneCopy }) {
  const c = copy.phrase;
  const g = useNeck();
  const choice = useBackingChoice();
  const { player } = useTheory();
  const [seed, setSeed] = useState(newSeed);
  const lines = useMemo(() => phrase(choice.box, choice.bars, seededRandom(seed)), [choice.box, choice.bars, seed]);
  const backing = useBacking(choice.bars, BACKINGS[choice.id].style, choice.bpm, ({ bar, eighth, at, seconds }) => {
    for (const x of lines[bar]!) if (x.at === eighth) player.pluck(x.note.midi, at, seconds(x.length) * 0.95);
  });

  const at = backing.bar ?? 0;
  const first = at - (at % PHRASE_BARS);
  const group = lines.slice(first, first + PHRASE_BARS);
  const columns: TabNote[][] = [];
  const counts: string[] = [];
  const barLines: number[] = [];
  const columnOf = new Map<string, number>();
  group.forEach((notes, k) => {
    if (k > 0) barLines.push(columns.length);
    if (notes.length === 0) {
      columns.push([]);
      counts.push(c.yourTurn);
      return;
    }
    for (const x of notes) {
      columnOf.set(`${k}:${x.at}`, columns.length);
      columns.push([{ key: `${k}:${x.at}`, string: x.note.string, fret: x.note.fret, midi: x.note.midi }]);
      counts.push(countWord(x.at, c.offbeat));
    }
  });
  const eighth = backing.current === null ? null : backing.current % EIGHTHS_PER_BAR;
  const sounding = backing.bar === null || eighth === null ? undefined : lines[backing.bar]!.find((x) => x.at <= eighth && eighth < x.at + x.length);
  const column = sounding ? (columnOf.get(`${at - first}:${sounding.at}`) ?? null) : null;
  const groupKeys = new Set(group.flat().map((x) => posKey(x.note)));
  const dots = choice.box.notes.map((n) => (groupKeys.has(posKey(n)) ? { ...quietDot(n), dim: false, label: n.name } : quietDot(n)));

  const role = phraseRole(at);
  const ending = lines[at]!.at(-1);
  const caption =
    backing.bar === null
      ? c.idle
      : fill(c.roles[role], { n: at + 1, name: ending?.note.name ?? '', degree: ending ? degreeText(toneIn(ending.note, choice.bars[at]!.chord) ?? ending.note.degree) : '', symbol: choice.bars[at]!.symbol });
  const name = scaleName(copy, BACKINGS[choice.id].scale, choice.tonic);

  return (
    <div className="board">
      <BackingControls copy={copy} choice={choice} backing={backing}>
        <Button ghost onClick={() => setSeed(newSeed())}>
          {c.newIdea}
        </Button>
      </BackingControls>
      <Fretboard geometry={g} dots={dots} box={choice.box} active={sounding ? [posKey(sounding.note)] : []} label={fill(copy.neck, { scale: name })} />
      <Tab columns={columns} counts={counts} barLines={barLines} column={column} active={sounding ? [`${at - first}:${sounding.at}`] : []} label={c.tab} />
      <BarGrid label={copy.grid} bars={choice.bars} current={backing.bar} />
      <p className="caption" aria-live="polite">
        {caption}
      </p>
    </div>
  );
}

// --- Step 5 ---

type EarHelp = 'first' | 'none';

function EarScene({ copy }: { copy: SceneCopy['ear'] }) {
  const { player } = useTheory();
  const g = useNeck();
  const [tonic, setTonic] = useState<NoteName>(EAR_TONIC);
  const [bars, setBars] = useState<EarBars>(1);
  const box = useMemo(() => earWindow(tonic), [tonic]);
  const [question, setQuestion] = useState<EarNote[]>(() => earQuestion(box, Math.random));
  const [help, setHelp] = useState<EarHelp>('first');
  const start = help === 'first' ? 1 : 0;
  const [found, setFound] = useState(start);
  const [missed, setMissed] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const { score, settle } = useQuizScore('solo-ear');
  const solved = found >= question.length;

  const cell = cellSeconds(EAR_BPM, 2);
  const clock = useClock(
    LICK_EIGHTHS * bars,
    cell,
    (i, delay) => {
      for (const n of question) if (n.at === i) player.pluck(n.midi, delay, n.length * cell * 0.95);
    },
    false,
  );

  const reset = (q: EarNote[], h: EarHelp) => {
    clock.stop();
    setQuestion(q);
    setFound(h === 'first' ? 1 : 0);
    setMissed(false);
    setMessage(null);
  };
  const next = () => {
    // Skipping an idea you have not found counts as a miss, as in every quiz.
    if (!solved) settle(false);
    reset(earQuestion(box, Math.random, question, bars), help);
  };
  // Leaving an idea you started on (any click) through a setting counts as a miss; "next" counts any.
  const started = missed || found > start;
  const change = (k: NoteName, b: EarBars) => {
    if (sameNote(k, tonic) && b === bars) return;
    if (!solved && started) settle(false);
    setTonic(k);
    setBars(b);
    reset(earQuestion(earWindow(k), Math.random, question, b), help);
  };
  const chooseHelp = (h: EarHelp) => {
    if (h === help) return;
    if (!solved && started) settle(false);
    setHelp(h);
    reset(earQuestion(box, Math.random, question, bars), h);
  };
  const click = (d: FretDot) => {
    if (solved) return;
    const r = judgeEar(question, found, d.midi);
    // Notes already found (or given) just play again: hearing them is not an answer.
    if (r.kind === 'wrong' && question.slice(0, found).some((n) => n.midi === d.midi)) return;
    if (r.kind === 'wrong') {
      setMissed(true);
      return setMessage(fill(r.direction === 'higher' ? copy.higher : copy.lower, { name: d.label ?? '' }));
    }
    const now = found + 1;
    setFound(now);
    if (now < question.length) return setMessage(fill(copy.progress, { found: now, count: question.length }));
    settle(!missed);
    const notes = question.map((n) => degreeText(n.degree)).join(' ');
    setMessage(fill(missed ? copy.solvedMissed : copy.solved, { notes }));
  };

  const shown = new Set(question.slice(0, found).map(posKey));
  const dots = box.notes.map((n): FretDot => ({
    key: posKey(n),
    string: n.string,
    fret: n.fret,
    midi: n.midi,
    label: n.name,
    tone: shown.has(posKey(n)) ? 'home' : 'plain',
  }));
  // While playing, light the notes only once the idea is found: lighting them earlier gives it away.
  const sounding = solved && clock.current !== null ? question.filter((n) => n.at <= clock.current! && clock.current! < n.at + n.length) : [];

  return (
    <div className="board">
      <KeyFinder keys={EAR_KEYS} label={copy.key} value={tonic} onChange={(k) => change(k, bars)} />
      <div className="controls">
        <Button onClick={clock.toggle}>{clock.playing ? copy.stop : copy.hear}</Button>
        <Button onClick={next} ghost>
          {copy.next}
        </Button>
        <ChipGroup<EarHelp>
          label={copy.help}
          items={[
            { value: 'first', text: copy.helpFirst },
            { value: 'none', text: copy.helpNone },
          ]}
          value={help}
          onChange={chooseHelp}
        />
        <ChipGroup<EarBars>
          label={copy.length}
          items={[
            { value: 1, text: copy.oneBar },
            { value: 2, text: copy.twoBars },
          ]}
          value={bars}
          onChange={(b) => change(tonic, b)}
        />
        <span className="muted small">{fill(copy.score, score)}</span>
      </div>
      <Fretboard geometry={g} dots={dots} label={fill(copy.neck, { key: format(tonic) })} box={box} active={sounding.map(posKey)} onDot={click} />
      <p className={solved ? 'caption good' : 'caption'} aria-live="polite">
        {message ?? (start > 0 ? fill(copy.progress, { found, count: question.length }) : copy.idle)}
      </p>
    </div>
  );
}

// --- Step 6 ---

/** The count word an eighth of the bar starts on: '1', '1&' (with the lesson's off-beat word). */
function countWord(eighth: number, offbeat: string): string {
  return eighth % 2 === 0 ? String(eighth / 2 + 1) : fill(offbeat, { n: Math.floor(eighth / 2) + 1 });
}

type TakeMode = 'idle' | 'recording' | 'playing';

function RecordScene({ copy }: { copy: SceneCopy }) {
  const c = copy.record;
  const { player } = useTheory();
  const g = useNeck();
  // A shared link or the take saved last time, read once.
  const [opened] = useState(() => initialTake());
  const choice = useBackingChoice(opened?.saved);
  const [take, setTake] = useState<readonly TakeNote[]>(() => opened?.saved.take ?? []);
  const [mode, setMode] = useState<TakeMode>('idle');
  const [recorded, setRecorded] = useState(opened !== null);
  const [notice, setNotice] = useState<string | null>(opened ? (opened.from === 'link' ? c.shared : c.restored) : null);
  const saved = useMemo(() => ({ id: choice.id, tonic: choice.tonic, bpm: choice.bpm, take }), [choice.id, choice.tonic, choice.bpm, take]);
  // A shared take is for listening: it is not saved over yours, and a reload does not bring it back.
  useEffect(() => {
    if (opened?.from === 'link') forgetTakeParam();
  }, [opened]);
  /** The take as it stands, read when a recording pass ends. */
  const latest = useRef(saved);
  latest.current = saved;
  const [version, setVersion] = useState<'yours' | 'fixed'>('yours');
  // Read by the clock: its first step runs before React re-renders with the new state.
  // `take` mirrors the recorded take (clicks add to it); `playback` is the version being played back.
  const live = useRef<{ mode: TakeMode; take: readonly TakeNote[]; playback: readonly TakeNote[] }>({ mode: 'idle', take: opened?.saved.take ?? [], playback: [] });
  /** When each eighth of this pass sounds (seconds, performance clock): clicks go to the nearest. */
  const times = useRef(new Map<number, number>());
  const pendingTaps = useRef<{ note: SoloNote; at: number }[]>([]);
  const captureTaps = useCallback((through: number) => {
    let next = live.current.take;
    pendingTaps.current = pendingTaps.current.filter(({ note, at }) => {
      if (at > through) return true;
      const step = nearestStep(times.current, at);
      if (step !== null) next = recordNote(next, note, step);
      return false;
    });
    if (next !== live.current.take) {
      live.current.take = next;
      setTake(next);
    }
  }, []);
  const backing = useBacking(
    choice.bars,
    BACKINGS[choice.id].style,
    choice.bpm,
    (s) => {
      if (live.current.mode === 'recording') {
        const at = performance.now() / 1000 + s.at;
        times.current.set(s.step, at);
        captureTaps(at);
      } else if (live.current.mode === 'playing') {
        for (const t of live.current.playback) if (t.step === s.step) player.pluck(t.note.midi, s.at, s.seconds(2));
      }
    },
    false,
  );
  // A pass that ran to the end stops the backing: the scene is idle again.
  const active: TakeMode = backing.playing ? mode : 'idle';
  // When a recording pass ends (to the end, or stopped), keep the take in this browser, once.
  useEffect(() => {
    if (backing.playing || live.current.mode !== 'recording') return;
    live.current.mode = 'idle';
    captureTaps(Infinity);
    if (live.current.take.length > 0) storeTake({ ...latest.current, take: live.current.take });
  }, [backing.playing, captureTaps]);

  const keep = (next: TakeNote[]) => {
    live.current.take = next;
    setTake(next);
    setVersion('yours');
    setNotice(null);
  };
  const copyLink = () => {
    const url = takeLink(saved);
    const failed = () => setNotice(fill(c.copyFailed, { url }));
    try {
      navigator.clipboard.writeText(url).then(() => setNotice(c.copied), failed);
    } catch {
      failed();
    }
  };
  const { take: fixed, fixed: fixedCount } = useMemo(() => fixLandings(take, choice.bars, choice.box), [take, choice.bars, choice.box]);
  /** The version shown, marked and played back: yours unless a fixed version exists and is picked. */
  const shownVersion = fixedCount > 0 ? version : 'yours';
  const shown = shownVersion === 'fixed' ? fixed : take;
  const run = (m: 'recording' | 'playing') => {
    if (backing.playing) return backing.stop();
    live.current.mode = m;
    setNotice(null);
    if (m === 'playing') live.current.playback = shown;
    times.current.clear();
    pendingTaps.current = [];
    if (m === 'recording') {
      keep([]);
      setRecorded(true);
    }
    setMode(m);
    backing.toggle();
  };
  // A new backing or key makes the old take meaningless.
  const reset = () => {
    pendingTaps.current = [];
    keep([]);
    setRecorded(false);
  };
  const click = (d: FretDot) => {
    if (active !== 'recording') return;
    const n = choice.box.notes.find((x) => posKey(x) === d.key);
    if (!n) return;
    pendingTaps.current.push({ note: n, at: performance.now() / 1000 });
    // Wait for an enclosing eighth if the clock has scheduled only earlier ones.
    const last = times.current.size - 1;
    const end = choice.bars.length * EIGHTHS_PER_BAR - 1;
    captureTaps(last === end ? Infinity : (times.current.get(last) ?? -Infinity));
  };

  const barIndex = backing.bar ?? 0;
  const bar = choice.bars[barIndex]!;
  const sounding = active === 'playing' && backing.current !== null ? shown.filter((t) => t.step === backing.current) : [];
  const dots = choice.box.notes.map((n): FretDot => {
    const d = toneIn(n, bar.chord);
    return d ? { ...quietDot(n), dim: false, label: degreeText(d), tone: d === '1' ? 'home' : 'plain' } : { ...quietDot(n), dim: false };
  });
  const marks = useMemo(
    () =>
      landings(shown, choice.bars).map((m): BarMark | null =>
        m.kind === 'rest' ? null : m.kind === 'tone' ? { text: `✓ ${degreeText(m.degree)}`, good: true, description: fill(c.landedOn, { degree: degreeText(m.degree) }) } : { text: '✗', good: false, description: c.missed },
      ),
    [shown, choice.bars, c],
  );
  const columns = shown.map((t): TabNote[] => [{ key: `${t.step}:${t.note.midi}`, string: t.note.string, fret: t.note.fret, midi: t.note.midi }]);
  const counts = shown.map((t) => countWord(t.step % EIGHTHS_PER_BAR, copy.phrase.offbeat));
  const barLines = shown.flatMap((t, i) => (i > 0 && barOf(t) !== barOf(shown[i - 1]!) ? [i] : []));
  const column = sounding.length > 0 ? shown.indexOf(sounding[0]!) : null;
  const sum = useMemo(() => takeSummary(shown, choice.bars), [shown, choice.bars]);
  const caption =
    active === 'recording'
      ? fill(c.recording, { n: barIndex + 1, symbol: bar.symbol })
      : active === 'playing'
        ? fill(c.playing, { n: barIndex + 1, symbol: bar.symbol })
        : notice !== null
          ? notice
          : take.length > 0
          ? `${fill(c.summary, { ...sum })}${shownVersion === 'fixed' ? ` ${fill(c.fixedNote, { count: fixedCount })}` : ''}`
          : recorded
            ? c.empty
            : c.idle;

  return (
    <div className="board">
      <BackingControls copy={copy} choice={{
          ...choice,
          choose: (b) => {
            reset();
            choice.choose(b);
          },
          setTonic: (k) => {
            reset();
            choice.setTonic(k);
          },
          setBpm: (b) => {
            setNotice(null);
            choice.setBpm(b);
          },
        }} backing={backing} hidePlay>
        {active !== 'playing' && <Button onClick={() => run('recording')}>{active === 'recording' ? copy.stop : c.record}</Button>}
        {active === 'playing' && <Button onClick={() => run('playing')}>{copy.stop}</Button>}
        {active === 'idle' && fixedCount > 0 && (
          <ChipGroup<'yours' | 'fixed'>
            label={c.version}
            items={[
              { value: 'yours', text: c.yours },
              { value: 'fixed', text: c.fixed },
            ]}
            value={shownVersion}
            onChange={(v) => {
              setNotice(null);
              setVersion(v);
            }}
          />
        )}
        {active === 'idle' && take.length > 0 && (
          <>
            <Button onClick={() => run('playing')} ghost>
              {c.hearBack}
            </Button>
            <Button onClick={copyLink} ghost>
              {c.copyLink}
            </Button>
            <Button
              onClick={() => {
                backing.stop();
                reset();
                storeTake(null);
              }}
              ghost
            >
              {c.clear}
            </Button>
          </>
        )}
      </BackingControls>
      <Fretboard geometry={g} dots={dots} box={choice.box} label={fill(copy.neck, { scale: scaleName(copy, BACKINGS[choice.id].scale, choice.tonic) })} active={sounding.map((t) => posKey(t.note))} onDot={click} />
      <BarGrid label={copy.grid} bars={choice.bars} current={backing.bar} marks={marks} />
      {take.length > 0 && <Tab columns={columns} counts={counts} barLines={barLines} column={column} active={sounding.map((t) => `${t.step}:${t.note.midi}`)} label={c.tab} />}
      <p className="caption" aria-live="polite">
        {caption}
      </p>
    </div>
  );
}
