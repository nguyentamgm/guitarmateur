/**
 * Pure TypeScript arpeggio generators (no shape tables): open chord arpeggios, top-3-string
 * triad inversions, single-string arpeggios, 1- and 2-octave E/A/C shapes, in-position chord
 * tone pools, and voice-led loops across bar lines.
 */
import {
  CHORDS,
  bluesChord,
  chordNotes,
  chordToneDegree,
  degreeOf,
  diatonicChords,
  format,
  mod,
  pc,
  progression,
  twelveBar,
  type BluesDegree,
  type Chord,
  type DegreeLabel,
  type NoteName,
} from '../music';
import {
  STRINGS,
  fretsOf,
  homeFret,
  midiAt,
  pitchAtPos,
  type FretPos,
  type StringNumber,
} from './neck';
import { scaleNeck, type NeckNote } from './notes';
import { closestPath } from './paths';
import { positions } from './positions';
import { sequence, upAndDown, type Direction, type SequenceId } from './sequences';
import { openVoicing, triadShape, type VoicingOptions } from './voicings';

export type ArpeggioDirection = 'up' | 'down' | 'upDown';
export type ArpeggioStart = '1' | '3' | '5' | 'b7';
export type ArpeggioShape = 'E' | 'A' | 'C';

export type ArpeggioNote = NeckNote;

export interface ArpeggioVoicing {
  readonly chord: Chord;
  /** Played notes, ascending in pitch (or low string to high string). */
  readonly notes: readonly ArpeggioNote[];
  readonly minFret: number;
  readonly maxFret: number;
  readonly muted?: readonly StringNumber[];
}

export interface FretWindowOptions {
  readonly minFret?: number;
  readonly maxFret?: number;
}

export interface TopTriadOptions extends FretWindowOptions {
  readonly strings?: readonly [StringNumber, StringNumber, StringNumber];
}

export interface OctaveArpeggioOptions extends FretWindowOptions {
  readonly octaves: 1 | 2;
  readonly shape?: ArpeggioShape;
}

export interface VoiceLeadOptions {
  readonly notesPerBar?: number;
  readonly initialDirection?: Direction;
  readonly start?: ArpeggioStart;
}

export interface VoiceLedBar {
  readonly chord: Chord;
  readonly notes: readonly ArpeggioNote[];
}

export interface VoiceLedSet {
  readonly minFret: number;
  readonly maxFret: number;
  readonly bars: readonly VoiceLedBar[];
  readonly notes: readonly ArpeggioNote[];
}

/** Annotate a fretboard position with its MIDI pitch, spelled name and chord degree. */
export function arpeggioNote(pos: FretPos, chord: Chord): ArpeggioNote {
  const context = chordNotes(chord);
  const pitch = pitchAtPos(pos, context);
  const degree = chordToneDegree(chord, pitch) ?? degreeOf(chord.root, pitch);
  return {
    ...pos,
    midi: midiAt(pos),
    name: format(pitch),
    degree,
    isTonic: degree === '1',
  };
}

function voicingOf(
  chord: Chord,
  positions: readonly FretPos[],
  muted?: readonly StringNumber[],
): ArpeggioVoicing {
  const notes = positions.map((p) => arpeggioNote(p, chord));
  const frets = notes.map((n) => n.fret);
  return {
    chord,
    notes,
    minFret: Math.min(...frets),
    maxFret: Math.max(...frets),
    muted,
  };
}

/** Open chord notes ordered low string to high string, derived from `openVoicing()`. */
export function openChordArpeggio(
  chord: Chord,
  opts: VoicingOptions = {},
): ArpeggioVoicing | null {
  const voicing = openVoicing(chord, opts);
  if (!voicing) return null;
  return voicingOf(chord, voicing.notes, voicing.muted);
}

/**
 * Close-position triad on three strings (default 3–2–1) in root position (0), 1st inversion (1),
 * or 2nd inversion (2). Derived from `triadShape()` and string-by-string pitch math.
 */
export function topTriadArpeggio(
  chord: Chord,
  inversion: 0 | 1 | 2 = 0,
  opts: TopTriadOptions = {},
): ArpeggioVoicing | null {
  const formula = CHORDS[chord.id].formula;
  if (formula.length < 3) return null;
  const strings = opts.strings ?? ([3, 2, 1] as const);
  const [sLow, sMid, sHigh] = strings;
  const minFret = opts.minFret ?? 0;
  const maxFret = opts.maxFret ?? 15;

  const triad = chordNotes(chord).slice(0, 3);
  const rotated = [...triad.slice(inversion), ...triad.slice(0, inversion)];
  const [pLow, pMid, pHigh] = [rotated[0]!, rotated[1]!, rotated[2]!];

  const isConsecutiveDown = sMid === sLow - 1 && sHigh === sLow - 2;
  const semiMid = mod(pc(pMid) - pc(pLow), 12) || 12;
  const rawSemiHigh = mod(pc(pHigh) - pc(pLow), 12) || 12;
  const semiHigh = rawSemiHigh <= semiMid ? rawSemiHigh + 12 : rawSemiHigh;

  const candidates = fretsOf(pLow, sLow, maxFret).filter((f) => f >= minFret);
  for (const fLow of candidates) {
    let positions: readonly FretPos[] | null = null;
    if (inversion === 0 && isConsecutiveDown && formula.length === 3) {
      positions = triadShape({ string: sLow, fret: fLow }, chord);
    } else {
      const fMid = fLow + semiMid - (midiAt({ string: sMid, fret: 0 }) - midiAt({ string: sLow, fret: 0 }));
      const fHigh =
        fLow + semiHigh - (midiAt({ string: sHigh, fret: 0 }) - midiAt({ string: sLow, fret: 0 }));
      if (fMid >= 0 && fHigh >= 0) {
        positions = [
          { string: sLow, fret: fLow },
          { string: sMid, fret: fMid },
          { string: sHigh, fret: fHigh },
        ];
      }
    }
    if (!positions) continue;
    if (positions.some((p) => p.fret < minFret || p.fret > maxFret)) continue;
    const muted = STRINGS.filter((s) => s !== sLow && s !== sMid && s !== sHigh);
    return voicingOf(chord, positions, muted);
  }
  return null;
}

/** All chord tones on a single string within `[minFret, maxFret]`, ordered low to high. */
export function singleStringArpeggio(
  chord: Chord,
  string: StringNumber,
  opts: FretWindowOptions = {},
): ArpeggioVoicing {
  const minFret = opts.minFret ?? 0;
  const maxFret = opts.maxFret ?? 15;
  const notes = chordNotes(chord)
    .flatMap((n) => fretsOf(n, string, maxFret))
    .filter((fret) => fret >= minFret)
    .map((fret) => arpeggioNote({ string, fret }, chord))
    .sort((a, b) => a.fret - b.fret);
  if (notes.length === 0) return { chord, notes: [], minFret, maxFret };
  return {
    chord,
    notes,
    minFret: notes[0]!.fret,
    maxFret: notes.at(-1)!.fret,
  };
}

const MINOR_THIRD_CHORDS = new Set(['minor', 'm7', 'm7b5', 'dim', 'dim7', 'm9', 'm11']);

/**
 * 1-octave or 2-octave arpeggio in E shape (root on string 6), A shape (root on string 5), or
 * C shape (root on string 5 reaching toward lower frets). Derived from `homeFret()` and pitch
 * windows, never from shape tables.
 */
export function octaveArpeggio(
  chord: Chord,
  opts: OctaveArpeggioOptions,
): ArpeggioVoicing | null {
  const shape = opts.shape ?? 'E';
  const anchorString: StringNumber = shape === 'E' ? 6 : 5;
  let anchorFret = homeFret(chord.root, anchorString);

  if (shape === 'C') {
    const reachDown = MINOR_THIRD_CHORDS.has(chord.id) ? 4 : 3;
    if (anchorFret < reachDown) anchorFret += 12;
    if (opts.minFret !== undefined && anchorFret - reachDown < opts.minFret) anchorFret += 12;
  } else if (opts.minFret !== undefined && anchorFret < opts.minFret) {
    anchorFret += 12;
  }

  let coreMin: number;
  let coreMax: number;
  if (shape === 'E') {
    coreMin = Math.max(0, anchorFret - 1);
    coreMax =
      anchorFret === 0 && !MINOR_THIRD_CHORDS.has(chord.id) ? 4 : anchorFret + 3;
  } else if (shape === 'A') {
    coreMin = anchorFret;
    coreMax = anchorFret + 4;
  } else {
    const reachDown = MINOR_THIRD_CHORDS.has(chord.id) ? 4 : 3;
    coreMin = anchorFret - reachDown;
    coreMax = anchorFret;
  }

  const maxAllowed = opts.maxFret ?? 24;
  if (anchorFret > maxAllowed) return null;

  const allowedStrings = STRINGS.filter((s) => s <= anchorString);
  const chordPcs = new Set(chordNotes(chord).map(pc));
  const rootMidi = midiAt({ string: anchorString, fret: anchorFret });
  const topMidi = rootMidi + opts.octaves * 12;

  const positions: FretPos[] = [];
  let lastString: StringNumber = anchorString;

  for (let m = rootMidi; m <= topMidi; m++) {
    if (!chordPcs.has(mod(m, 12))) continue;
    const inCore = allowedStrings
      .map((string): FretPos | null => {
        const fret = m - midiAt({ string, fret: 0 });
        return fret >= coreMin && fret <= Math.min(coreMax, maxAllowed) ? { string, fret } : null;
      })
      .filter((p): p is FretPos => p !== null);

    let chosen: FretPos | null = null;
    if (inCore.length > 0) {
      chosen = inCore.sort((a, b) => {
        const aForward = a.string <= lastString ? 0 : 1;
        const bForward = b.string <= lastString ? 0 : 1;
        if (aForward !== bForward) return aForward - bForward;
        if (anchorFret === 0 && (a.fret === 0) !== (b.fret === 0)) {
          return a.fret === 0 ? -1 : 1;
        }
        // Moving monotonically upward across strings: prefer the thickest string still <= lastString,
        // or the next thinner string.
        const aDist = lastString - a.string;
        const bDist = lastString - b.string;
        if (aDist !== bDist) return aDist - bDist;
        return a.fret - b.fret;
      })[0]!;
    } else if (opts.octaves === 2 && shape !== 'E') {
      // A and C shapes reach the 2nd-octave root on string 1 five frets above the anchor.
      const extFret = m - midiAt({ string: 1, fret: 0 });
      if (extFret >= coreMin && extFret <= Math.min(anchorFret + 5, maxAllowed)) {
        chosen = { string: 1, fret: extFret };
      }
    }

    if (!chosen) return null;
    positions.push(chosen);
    lastString = chosen.string;
  }

  const muted = STRINGS.filter((s) => s > anchorString);
  return voicingOf(chord, positions, muted);
}

/**
 * Pentatonic box notes as `ArpeggioNote[]` (for `scaleContext` background on the neck),
 * derived from `positions()`.
 */
export function pentatonicBoxContext(
  tonic: NoteName,
  scale: 'minorPentatonic' | 'majorPentatonic' | 'minorBlues' | 'majorBlues' = 'minorPentatonic',
  boxIndex = 0,
): { readonly minFret: number; readonly maxFret: number; readonly notes: ArpeggioNote[] } {
  const box = positions({ tonic, scale, notesPerString: 2 })[boxIndex]!;
  return {
    minFret: box.minFret,
    maxFret: box.maxFret,
    notes: box.notes.map((p) => ({
      string: p.string,
      fret: p.fret,
      midi: midiAt(p),
      name: format(p.pitch),
      degree: p.degree,
      isTonic: p.isTonic,
    })),
  };
}

/**
 * Every chord tone of `chord` inside `[minFret, maxFret]`, sorted ascending by MIDI pitch.
 * Identical MIDI pitches (unisons across strings) are deduplicated, keeping the position nearest
 * the middle of the window.
 */
export function chordTonesInWindow(
  chord: Chord,
  minFret: number,
  maxFret: number,
  opts: { readonly strings?: readonly StringNumber[] } = {},
): ArpeggioNote[] {
  const strings = opts.strings ?? STRINGS;
  const center = (minFret + maxFret) / 2;
  const chordPcs = new Set(chordNotes(chord).map(pc));
  const byMidi = new Map<number, ArpeggioNote>();

  for (const string of strings) {
    for (let fret = minFret; fret <= maxFret; fret++) {
      const m = midiAt({ string, fret });
      if (!chordPcs.has(mod(m, 12))) continue;
      const candidate = arpeggioNote({ string, fret }, chord);
      const existing = byMidi.get(m);
      if (
        !existing ||
        Math.abs(candidate.fret - center) < Math.abs(existing.fret - center)
      ) {
        byMidi.set(m, candidate);
      }
    }
  }

  return [...byMidi.values()].sort((a, b) => a.midi - b.midi);
}

/** Whether a chord degree matches a chosen starting-degree filter (`1`, `3`, `5`, or `b7`). */
export function matchesStart(degree: DegreeLabel, start: ArpeggioStart): boolean {
  if (start === '1') return degree === '1' || degree === '8';
  if (start === '3') return degree === '3' || degree === 'b3';
  if (start === '5') return degree === '5' || degree === 'b5' || degree === '#5';
  return degree === 'b7' || degree === '7' || degree === 'bb7';
}

/**
 * Begin a run (already in playing order) on its first note of the `start` degree, dropping the
 * notes before it; with fewer than 3 notes left, they wrap to the end instead. No match keeps it.
 */
function runFromStart(run: readonly ArpeggioNote[], start: ArpeggioStart): ArpeggioNote[] {
  const idx = run.findIndex((n) => matchesStart(n.degree, start));
  if (idx <= 0) return [...run];
  if (run.length - idx >= 3) return run.slice(idx);
  return [...run.slice(idx), ...run.slice(0, idx)];
}

/**
 * Order an ascending list of arpeggio notes by direction (`up`, `down`, `upDown`) and optional
 * starting chord degree (`1`, `3`, `5`, `b7`). With a start (any start but `1`, or `anchorStart`),
 * Up and Up–down begin on the lowest note of that degree, Down on the highest one, then descend.
 */
export function arpeggioOrder(
  notes: readonly ArpeggioNote[],
  direction: ArpeggioDirection,
  start: ArpeggioStart = '1',
  opts: { readonly anchorStart?: boolean } = {},
): ArpeggioNote[] {
  if (notes.length === 0) return [];
  const anchored = start !== '1' || opts.anchorStart === true;
  if (direction === 'down') {
    if (!anchored) return [...notes].reverse();
    return runFromStart([...notes].sort((a, b) => b.midi - a.midi), start);
  }
  const base = anchored ? runFromStart(notes, start) : [...notes];
  return direction === 'up' ? base : upAndDown(base);
}

export interface InPositionOptions {
  readonly minFret?: number;
  readonly maxFret?: number;
  readonly windowSize?: number;
}

export interface InPositionBar {
  readonly chord: Chord;
  readonly minFret: number;
  readonly maxFret: number;
  readonly notes: readonly ArpeggioNote[];
}

export interface InPositionSet {
  readonly bars: readonly InPositionBar[];
  readonly notes: readonly ArpeggioNote[];
  readonly minFret: number;
  readonly maxFret: number;
}

function hasAllChordTones(chord: Chord, notes: readonly ArpeggioNote[]): boolean {
  const present = new Set(notes.map((n) => mod(n.midi, 12)));
  return chordNotes(chord).every((p) => present.has(pc(p)));
}

/**
 * Find chord tones for a progression inside one fixed 4-fret window using `closestPath()` to
 * minimize hand travel across bar lines. Anchors bar 0 near its E-shape root on string 6 unless
 * `minFret` is given.
 */
export function inPositionArpeggios(
  chords: readonly Chord[],
  opts: InPositionOptions = {},
): InPositionSet {
  if (chords.length === 0) return { bars: [], notes: [], minFret: 0, maxFret: 0 };
  const span = Math.max(1, (opts.windowSize ?? 4) - 1);

  let bars: InPositionBar[];
  if (opts.minFret !== undefined) {
    const minFret = opts.minFret;
    const maxFret = opts.maxFret ?? minFret + span;
    bars = chords.map((chord) => ({
      chord,
      minFret,
      maxFret,
      notes: chordTonesInWindow(chord, minFret, maxFret),
    }));
  } else {
    const anchor = homeFret(chords[0]!.root, 6);
    const preferredMin = anchor === 0 ? 11 : anchor - 1;
    const candidatesFor = (chord: Chord): InPositionBar[] => {
      const out: InPositionBar[] = [];
      for (let f = 0; f <= 12; f++) {
        const notes = chordTonesInWindow(chord, f, f + span);
        if (hasAllChordTones(chord, notes)) {
          out.push({ chord, minFret: f, maxFret: f + span, notes });
        }
      }
      return out.length > 0
        ? out
        : [{ chord, minFret: preferredMin, maxFret: preferredMin + span, notes: chordTonesInWindow(chord, preferredMin, preferredMin + span) }];
    };

    const choices = chords.map((chord, i) => {
      const all = candidatesFor(chord);
      if (i === 0) {
        const anchored = all.filter((w) => w.minFret === preferredMin);
        if (anchored.length > 0) return anchored;
      }
      return all;
    });
    bars = closestPath(choices, (w) => w.minFret);
  }

  const combined = new Map<string, ArpeggioNote>();
  for (const bar of bars) {
    for (const note of bar.notes) {
      const key = `${note.string}/${note.fret}`;
      if (!combined.has(key)) combined.set(key, note);
    }
  }

  return {
    bars,
    notes: [...combined.values()].sort((a, b) => a.midi - b.midi),
    minFret: Math.min(...bars.map((b) => b.minFret)),
    maxFret: Math.max(...bars.map((b) => b.maxFret)),
  };
}

/**
 * Fill exactly `cells` steps from a run in playing order: a longer run is cut, a shorter one turns
 * around at its last note and walks back (and on again), without repeating the turning note.
 */
export function fitRun(run: readonly ArpeggioNote[], cells: number): ArpeggioNote[] {
  if (run.length === 0 || cells <= 0) return [];
  const cycle = run.length === 1 ? [...run] : [...run, ...run.slice(1, -1).reverse()];
  return Array.from({ length: cells }, (_, i) => cycle[i % cycle.length]!);
}

/** Apply a standard practice sequence (`straight`, `threes`, `fours`, `skip`) to arpeggio notes. */
export function arpeggioSequence(
  notes: readonly ArpeggioNote[],
  id: SequenceId,
  direction: Direction,
): ArpeggioNote[] {
  return sequence(notes.length, id, direction).map((i) => notes[i]!);
}

/**
 * Build one arpeggio run per chord inside `[minFret, maxFret]`, alternating ascending and
 * descending directions at each bar line and choosing the starting pitch closest to the previous
 * bar's ending note (smooth voice leading around the loop).
 */
export function voiceLeadRuns(
  chords: readonly Chord[],
  minFret: number,
  maxFret: number,
  opts: VoiceLeadOptions = {},
): ArpeggioNote[][] {
  if (chords.length === 0) return [];
  const notesPerBar = opts.notesPerBar ?? 4;
  const initial = opts.initialDirection ?? 'up';
  const start = opts.start ?? '1';

  const candidatesPerBar: ArpeggioNote[][][] = chords.map((chord, i) => {
    const pool = chordTonesInWindow(chord, minFret, maxFret);
    if (pool.length === 0) return [];
    const k = Math.min(notesPerBar, pool.length);
    const dir: Direction = i % 2 === 0 ? initial : initial === 'up' ? 'down' : 'up';
    const runs: ArpeggioNote[][] = [];
    for (let s = 0; s + k <= pool.length; s++) {
      const slice = pool.slice(s, s + k);
      runs.push(dir === 'up' ? slice : [...slice].reverse());
    }
    if (i === 0 && start !== '1') {
      const matching = runs.filter((r) => matchesStart(r[0]!.degree, start));
      if (matching.length > 0) return matching;
    }
    return runs;
  });

  if (candidatesPerBar.some((c) => c.length === 0)) return [];

  const n = candidatesPerBar.length;
  const jump = (a: readonly ArpeggioNote[], b: readonly ArpeggioNote[]) =>
    Math.abs(a.at(-1)!.midi - b[0]!.midi);
  const spread = (runs: readonly (readonly ArpeggioNote[])[]) =>
    runs.reduce((s, r) => s + r.reduce((t, x) => t + x.midi, 0), 0);

  let bestPath: ArpeggioNote[][] = [];
  let bestCost: readonly [number, number] = [Infinity, Infinity];

  for (const first of candidatesPerBar[0]!) {
    if (n === 1) {
      const cost: readonly [number, number] = [0, spread([first])];
      if (cost[1] < bestCost[1]) {
        bestPath = [first];
        bestCost = cost;
      }
      continue;
    }

    // Dynamic programming backwards from bar n-1 (closing loop to `first`) to bar 1.
    const restCost: (readonly [number, number])[][] = Array.from({ length: n }, () => []);
    restCost[n - 1] = candidatesPerBar[n - 1]!.map((run) => [
      jump(run, first),
      run.reduce((s, x) => s + x.midi, 0),
    ]);

    for (let i = n - 2; i >= 1; i--) {
      restCost[i] = candidatesPerBar[i]!.map((run) => {
        let min: readonly [number, number] = [Infinity, Infinity];
        for (let k = 0; k < candidatesPerBar[i + 1]!.length; k++) {
          const next = candidatesPerBar[i + 1]![k]!;
          const nextCost = restCost[i + 1]![k]!;
          const c: readonly [number, number] = [
            jump(run, next) + nextCost[0],
            run.reduce((s, x) => s + x.midi, 0) + nextCost[1],
          ];
          if (c[0] < min[0] || (c[0] === min[0] && c[1] < min[1])) min = c;
        }
        return min;
      });
    }

    const path: ArpeggioNote[][] = [first];
    let totalJump = 0;
    for (let i = 1; i < n; i++) {
      const prev = path[i - 1]!;
      let bestIdx = 0;
      let pickCost: readonly [number, number] = [Infinity, Infinity];
      candidatesPerBar[i]!.forEach((run, k) => {
        const nextCost = restCost[i]![k]!;
        const c: readonly [number, number] = [jump(prev, run) + nextCost[0], nextCost[1]];
        if (c[0] < pickCost[0] || (c[0] === pickCost[0] && c[1] < pickCost[1])) {
          bestIdx = k;
          pickCost = c;
        }
      });
      if (i === 1) totalJump = pickCost[0];
      path.push(candidatesPerBar[i]![bestIdx]!);
    }

    const totalCost: readonly [number, number] = [totalJump, spread(path)];
    if (
      totalCost[0] < bestCost[0] ||
      (totalCost[0] === bestCost[0] && totalCost[1] < bestCost[1])
    ) {
      bestPath = path;
      bestCost = totalCost;
    }
  }

  return bestPath;
}

/**
 * Derive a voice-led multi-bar arpeggio sequence inside one 4-fret window chosen via
 * `inPositionArpeggios()` (`closestPath()`), alternating direction across bar lines with
 * `voiceLeadRuns()`.
 */
export function voiceLeadProgression(
  chords: readonly Chord[],
  opts: VoiceLeadOptions & InPositionOptions = {},
): VoiceLedSet {
  const pos = inPositionArpeggios(chords, opts);
  if (pos.bars.length === 0) return { minFret: 0, maxFret: 0, bars: [], notes: [] };
  const runs = voiceLeadRuns(chords, pos.minFret, pos.maxFret, opts);
  const bars: VoiceLedBar[] = chords.map((chord, i) => ({
    chord,
    notes: runs[i] ?? [],
  }));
  const seen = new Map<string, ArpeggioNote>();
  for (const bar of bars) {
    for (const note of bar.notes) {
      const key = `${note.string}/${note.fret}`;
      if (!seen.has(key)) seen.set(key, note);
    }
  }
  return {
    minFret: pos.minFret,
    maxFret: pos.maxFret,
    bars,
    notes: [...seen.values()].sort((a, b) => a.midi - b.midi),
  };
}

export interface GuideTonePair {
  readonly from: ArpeggioNote;
  readonly to: ArpeggioNote;
}

/**
 * Find same-string half-step `♭7 → 3` guide-tone resolutions across consecutive chords inside
 * `[minFret, maxFret]`, preferring inner strings (4 and 3) closest to the center of the window.
 */
export function guideTonePairs(
  chords: readonly Chord[],
  minFret: number,
  maxFret: number,
): GuideTonePair[] {
  const center = (minFret + maxFret) / 2;
  const pairs: GuideTonePair[] = [];
  for (let i = 0; i < chords.length - 1; i++) {
    const fromNotes = chordTonesInWindow(chords[i]!, minFret, maxFret).filter(
      (n) => n.degree === 'b7',
    );
    const toNotes = chordTonesInWindow(chords[i + 1]!, minFret, maxFret).filter(
      (n) => n.degree === '3' || n.degree === 'b3',
    );
    const candidates: GuideTonePair[] = [];
    for (const from of fromNotes) {
      const to = toNotes.find((n) => n.string === from.string && n.midi === from.midi - 1);
      if (to) candidates.push({ from, to });
    }
    if (candidates.length === 0) continue;
    candidates.sort((a, b) => {
      const aInner = Math.abs(a.from.string - 3.5);
      const bInner = Math.abs(b.from.string - 3.5);
      if (aInner !== bInner) return aInner - bInner;
      const aDist = Math.abs((a.from.fret + a.to.fret) / 2 - center);
      const bDist = Math.abs((b.from.fret + b.to.fret) / 2 - center);
      return aDist - bDist || b.from.string - a.from.string;
    });
    pairs.push(candidates[0]!);
  }
  return pairs;
}

export interface BluesDom7Options {
  readonly octaves?: 1 | 2;
  readonly notesPerBar?: number;
  readonly quickChange?: boolean;
  readonly turnaround?: boolean;
}

export interface BluesDom7Bar {
  readonly degree: BluesDegree;
  readonly shape: Exclude<ArpeggioShape, 'C'>;
  readonly chord: Chord;
  readonly notes: readonly ArpeggioNote[];
}

export interface BluesDom7Set {
  readonly shapes: Readonly<Record<BluesDegree, ArpeggioVoicing>>;
  readonly bars: readonly BluesDom7Bar[];
  readonly minFret: number;
  readonly maxFret: number;
}

/**
 * Derive a 12-bar blues of dominant 7th arpeggios in one neck neighborhood: E shape for I7
 * (string 6 root) and A shape for IV7 and V7 (string 5 root), keeping all three shapes together.
 */
export function bluesDom7Arpeggios(
  tonic: NoteName,
  opts: BluesDom7Options = {},
): BluesDom7Set {
  const octaves = opts.octaves ?? 2;
  const notesPerBar = opts.notesPerBar ?? 8;
  const anchorMin = homeFret(tonic, 6);

  const shapes: Record<BluesDegree, ArpeggioVoicing> = {
    I: octaveArpeggio(bluesChord(tonic, 'I'), { octaves, shape: 'E' })!,
    IV: octaveArpeggio(bluesChord(tonic, 'IV'), { octaves, shape: 'A', minFret: anchorMin })!,
    V: octaveArpeggio(bluesChord(tonic, 'V'), { octaves, shape: 'A', minFret: anchorMin })!,
  };

  const bars: BluesDom7Bar[] = twelveBar({
    quickChange: opts.quickChange,
    turnaround: opts.turnaround,
  }).map((degree) => {
    const voicing = shapes[degree];
    return {
      degree,
      shape: degree === 'I' ? 'E' : 'A',
      chord: voicing.chord,
      notes: voicing.notes.slice(0, notesPerBar),
    };
  });

  return {
    shapes,
    bars,
    minFret: Math.min(shapes.I.minFret, shapes.IV.minFret, shapes.V.minFret),
    maxFret: Math.max(shapes.I.maxFret, shapes.IV.maxFret, shapes.V.maxFret),
  };
}

export interface MinorTriadBox1Set {
  readonly box: { readonly minFret: number; readonly maxFret: number };
  readonly scaleNotes: readonly ArpeggioNote[];
  readonly chordNotes: readonly ArpeggioNote[];
  readonly runsByDirection: Readonly<Record<ArpeggioDirection, readonly (readonly ArpeggioNote[])[]>>;
}

function noteAbove(pool: readonly ArpeggioNote[], afterMidi: number, degree: DegreeLabel): ArpeggioNote {
  const hit = pool.find((n) => n.midi > afterMidi && n.degree === degree);
  if (!hit) throw new Error(`Missing degree ${degree} above MIDI ${afterMidi} in box 1`);
  return hit;
}

function noteBelow(pool: readonly ArpeggioNote[], beforeMidi: number, degree: DegreeLabel): ArpeggioNote {
  const hit = [...pool].reverse().find((n) => n.midi < beforeMidi && n.degree === degree);
  if (!hit) throw new Error(`Missing degree ${degree} below MIDI ${beforeMidi} in box 1`);
  return hit;
}

/**
 * Minor triad (`1 – ♭3 – 5`) inside minor pentatonic box 1 (`positions()`), plus quarter-note
 * phrases placing chord tones on strong beats (1, 3) and pentatonic passing notes (`4`, `♭7`)
 * on weak beats (2, 4).
 */
export function minorTriadInBox1(tonic: NoteName): MinorTriadBox1Set {
  const box = pentatonicBoxContext(tonic, 'minorPentatonic', 0);
  const chord: Chord = { root: tonic, id: 'minor' };
  const scaleNotes = box.notes;
  const chordNotesInBox = chordTonesInWindow(chord, box.minFret, box.maxFret);

  const chain = (
    start: ArpeggioNote,
    degrees: readonly DegreeLabel[],
    step: (pool: readonly ArpeggioNote[], midi: number, degree: DegreeLabel) => ArpeggioNote,
  ): ArpeggioNote[] => {
    const out = [start];
    for (const deg of degrees) out.push(step(scaleNotes, out.at(-1)!.midi, deg));
    return out;
  };

  // Ascending: b3 -> 4 -> 5 -> b7, then resolve onto 1 -> 4 -> 5 -> b7.
  const upBar1 = chain(scaleNotes.find((n) => n.degree === 'b3')!, ['4', '5', 'b7'], noteAbove);
  const upBar2 = chain(noteAbove(scaleNotes, upBar1.at(-1)!.midi, '1'), ['4', '5', 'b7'], noteAbove);

  // Descending: start on top root 1 -> b7 -> 5 -> 4, then b3 -> b7 -> 5 -> 4.
  const downBar1 = chain(
    [...scaleNotes].reverse().find((n) => n.degree === '1')!,
    ['b7', '5', '4'],
    noteBelow,
  );
  const downBar2 = chain(noteBelow(scaleNotes, downBar1.at(-1)!.midi, 'b3'), ['b7', '5', '4'], noteBelow);

  const up = [upBar1, upBar2] as const;
  const down = [downBar1, downBar2] as const;

  return {
    box: { minFret: box.minFret, maxFret: box.maxFret },
    scaleNotes,
    chordNotes: chordNotesInBox,
    runsByDirection: {
      up,
      down,
      upDown: [...up, ...down],
    },
  };
}

export interface MajorTriadPentatonicBar {
  readonly chord: Chord;
  readonly notes: readonly ArpeggioNote[];
  readonly runsByDirection: Readonly<Record<ArpeggioDirection, readonly (readonly ArpeggioNote[])[]>>;
}

export interface MajorTriadPentatonicSet {
  readonly box: { readonly minFret: number; readonly maxFret: number };
  readonly scaleNotes: readonly ArpeggioNote[];
  readonly bars: readonly MajorTriadPentatonicBar[];
  readonly runsByDirection: Readonly<Record<ArpeggioDirection, readonly (readonly ArpeggioNote[])[]>>;
}

function bridgedRunsForChord(
  chord: Chord,
  passingNotes: readonly ArpeggioNote[],
  passingPcs: ReadonlySet<number>,
  minFret: number,
  maxFret: number,
  dir: Direction,
): ArpeggioNote[][] {
  const pool = chordTonesInWindow(chord, minFret, maxFret);
  const targets = pool.filter((n) => !passingPcs.has(mod(n.midi, 12)));
  const strong = targets.length >= 2 ? targets : pool;
  const runs: ArpeggioNote[][] = [];

  if (dir === 'up') {
    for (const c0 of strong) {
      const p0 = passingNotes.find((n) => n.midi > c0.midi);
      const c1 = p0 ? strong.find((n) => n.midi > p0.midi) : undefined;
      const p1 = c1 ? passingNotes.find((n) => n.midi > c1.midi) : undefined;
      if (p0 && c1 && p1) runs.push([c0, p0, c1, p1]);
    }
  } else {
    const revPassing = [...passingNotes].reverse();
    const revStrong = [...strong].reverse();
    for (const c0 of revStrong) {
      const p0 = revPassing.find((n) => n.midi < c0.midi);
      const c1 = p0 ? revStrong.find((n) => n.midi < p0.midi) : undefined;
      const p1 = c1 ? revPassing.find((n) => n.midi < c1.midi) : undefined;
      if (p0 && c1 && p1) runs.push([c0, p0, c1, p1]);
    }
  }

  return runs;
}

function pickSmoothBarPath(
  candidatesPerBar: readonly (readonly (readonly ArpeggioNote[])[])[],
  closeLoop: boolean,
): (readonly ArpeggioNote[])[] {
  let best: (readonly ArpeggioNote[])[] = [];
  let bestScore: readonly [number, number] = [Infinity, Infinity];

  const search = (barIdx: number, chosen: (readonly ArpeggioNote[])[], totalJump: number, maxJump: number) => {
    if (barIdx === candidatesPerBar.length) {
      const closing = closeLoop ? Math.abs(chosen.at(-1)!.at(-1)!.midi - chosen[0]![0]!.midi) : 0;
      const score: readonly [number, number] = [totalJump + closing, Math.max(maxJump, closing)];
      if (score[0] < bestScore[0] || (score[0] === bestScore[0] && score[1] < bestScore[1])) {
        bestScore = score;
        best = [...chosen];
      }
      return;
    }
    const prevEnd = chosen.at(-1)!.at(-1)!.midi;
    for (const run of candidatesPerBar[barIdx]!) {
      const jump = Math.abs(prevEnd - run[0]!.midi);
      search(barIdx + 1, [...chosen, run], totalJump + jump, Math.max(maxJump, jump));
    }
  };

  const first = candidatesPerBar[0]?.[0];
  if (!first) return [];
  search(1, [first], 0, 0);
  return best;
}

/**
 * Major triads of `I – V – vi – IV` inside the E-shape major pentatonic box (`positions()`,
 * box index 1), with 4-beat phrases placing each chord's triad tones on strong beats (1, 3)
 * and major pentatonic degrees `2` and `6` on weak beats (2, 4).
 */
export function majorTriadInPentatonic(tonic: NoteName): MajorTriadPentatonicSet {
  const box = pentatonicBoxContext(tonic, 'majorPentatonic', 1);
  const scaleNotes = box.notes;
  const passingNotes = scaleNotes.filter((n) => n.degree === '2' || n.degree === '6');
  const passingPcs = new Set(passingNotes.map((n) => mod(n.midi, 12)));
  const chords = progression(tonic, 'I-V-vi-IV').map((d) => d.chord);

  const upPool = chords.map((c) => bridgedRunsForChord(c, passingNotes, passingPcs, box.minFret, box.maxFret, 'up'));
  const downPool = chords.map((c) => bridgedRunsForChord(c, passingNotes, passingPcs, box.minFret, box.maxFret, 'down'));

  const bars: MajorTriadPentatonicBar[] = chords.map((chord, i) => {
    const ups = upPool[i]!;
    const downs = downPool[i]!;
    const up1 = ups[0]!;
    const up2 = ups.find((r) => r[0]!.midi > up1.at(-1)!.midi) ?? ups.at(-1)!;
    const down1 = downs[0]!;
    const down2 = downs.find((r) => r[0]!.midi < down1.at(-1)!.midi) ?? downs.at(-1)!;
    const up = [up1, up2] as const;
    const down = [down1, down2] as const;
    return {
      chord,
      notes: chordTonesInWindow(chord, box.minFret, box.maxFret),
      runsByDirection: {
        up,
        down,
        upDown: [...up, ...down],
      },
    };
  });

  return {
    box: { minFret: box.minFret, maxFret: box.maxFret },
    scaleNotes,
    bars,
    runsByDirection: {
      up: pickSmoothBarPath(upPool, false),
      down: pickSmoothBarPath(downPool, false),
      upDown: pickSmoothBarPath(
        chords.map((_, i) => (i % 2 === 0 ? upPool[i]! : downPool[i]!)),
        true,
      ),
    },
  };
}

export interface Dom7BluesBar {
  readonly chord: Chord;
  readonly notes: readonly ArpeggioNote[];
  readonly runsByDirection: Readonly<Record<ArpeggioDirection, readonly (readonly ArpeggioNote[])[]>>;
}

export interface Dom7BluesSet {
  readonly box: { readonly minFret: number; readonly maxFret: number };
  readonly scaleNotes: readonly ArpeggioNote[];
  readonly bars: readonly Dom7BluesBar[];
  readonly runsByDirection: Readonly<Record<ArpeggioDirection, readonly (readonly ArpeggioNote[])[]>>;
}

/**
 * Dominant 7 arpeggios (`I7 – IV7 – V7`) inside minor blues box 1 (`positions()`), pairing
 * the minor blues scale (`1 – ♭3 – 4 – ♭5 – 5 – ♭7`) with each chord's major 3rd and ♭7.
 */
export function dom7WithBluesScale(tonic: NoteName): Dom7BluesSet {
  const box = pentatonicBoxContext(tonic, 'minorBlues', 0);
  const scaleNotes = box.notes;
  const iChord = bluesChord(tonic, 'I');
  const ivChord = bluesChord(tonic, 'IV');
  const vChord = bluesChord(tonic, 'V');

  const iPool = chordTonesInWindow(iChord, box.minFret, box.maxFret);
  const ivPool = chordTonesInWindow(ivChord, box.minFret, box.maxFret);
  const vPool = chordTonesInWindow(vChord, box.minFret, box.maxFret);

  const stepFrom = (
    start: ArpeggioNote,
    steps: readonly (readonly [readonly ArpeggioNote[], DegreeLabel])[],
  ): ArpeggioNote[] => {
    const out = [start];
    for (const [pool, deg] of steps) out.push(noteAbove(pool, out.at(-1)!.midi, deg));
    return out;
  };

  // I7: walk up through ♭5 → 5 and ♭3 → 3, ending on I7's major 3rd next to IV7's ♭7.
  const iUp = stepFrom(iPool[0]!, [
    [scaleNotes, 'b3'],
    [scaleNotes, 'b5'],
    [iPool, '5'],
    [iPool, 'b7'],
    [iPool, '1'],
    [scaleNotes, 'b3'],
    [iPool, '3'],
  ]);
  const iDown = [...iUp].reverse();

  // IV7: 8 ascending chord tones in box 1, plus a smooth loop from ♭7 up to ♭7 and back to 1.
  const ivUp = ivPool.slice(1);
  const ivDown = [...ivUp].reverse();
  const ivLoop = [...ivPool.slice(-5), ...ivPool.slice(-4, -1).reverse()];

  // V7: weave blues ♭5 and ♭7 approaches into V7's 1 and 3, plus a chord-tone bridge to I7.
  const vUp = stepFrom(vPool[0]!, [
    [vPool, 'b7'],
    [scaleNotes, 'b5'],
    [vPool, '1'],
    [scaleNotes, 'b7'],
    [vPool, '3'],
    [vPool, 'b7'],
    [vPool, '1'],
  ]);
  const vDown = [...vUp].reverse();
  const vLoop = [vPool[5]!, vPool[6]!, vPool[5]!, vPool[4]!, vPool[3]!, vPool[2]!, vPool[3]!, vPool[4]!];

  const bars: Dom7BluesBar[] = [
    {
      chord: iChord,
      notes: iPool,
      runsByDirection: { up: [iUp], down: [iDown], upDown: [iUp, iDown] },
    },
    {
      chord: ivChord,
      notes: ivPool,
      runsByDirection: { up: [ivUp], down: [ivDown], upDown: [ivUp, ivDown] },
    },
    {
      chord: vChord,
      notes: vPool,
      runsByDirection: { up: [vUp], down: [vDown], upDown: [vUp, vDown] },
    },
  ];

  return {
    box: { minFret: box.minFret, maxFret: box.maxFret },
    scaleNotes,
    bars,
    runsByDirection: {
      up: [iUp, ivUp, vUp, iUp],
      down: [iDown, ivDown, vDown, iDown],
      upDown: [iUp, ivLoop, vLoop, iDown],
    },
  };
}

export interface SoloCapstoneBar {
  readonly chord: Chord;
  readonly notes: readonly ArpeggioNote[];
  readonly runsByDirection: Readonly<Record<ArpeggioDirection, readonly (readonly ArpeggioNote[])[]>>;
}

export interface SoloCapstoneSet {
  readonly box: { readonly minFret: number; readonly maxFret: number };
  readonly scaleNotes: readonly ArpeggioNote[];
  readonly bars: readonly SoloCapstoneBar[];
  readonly runsByDirection: Readonly<Record<ArpeggioDirection, readonly (readonly ArpeggioNote[])[]>>;
}

function smoothBarPathDP(
  candidatesPerBar: readonly (readonly (readonly ArpeggioNote[])[])[],
  closeLoop: boolean,
): (readonly ArpeggioNote[])[] {
  const n = candidatesPerBar.length;
  const first = candidatesPerBar[0]?.[0];
  if (n === 0 || !first) return [];
  if (n === 1) return [first];

  const jump = (a: readonly ArpeggioNote[], b: readonly ArpeggioNote[]) =>
    Math.abs(a.at(-1)!.midi - b[0]!.midi);

  // Backwards DP from bar n-1 to bar 1 minimizing [totalJump, maxJump].
  const cost: (readonly [number, number])[][] = Array.from({ length: n }, () => []);
  const choice: number[][] = Array.from({ length: n }, () => []);

  cost[n - 1] = candidatesPerBar[n - 1]!.map((run) => {
    const closing = closeLoop ? jump(run, first) : 0;
    return [closing, closing];
  });

  for (let i = n - 2; i >= 1; i--) {
    const nextRuns = candidatesPerBar[i + 1]!;
    const nextCosts = cost[i + 1]!;
    cost[i] = candidatesPerBar[i]!.map((run) => {
      let bestCost: readonly [number, number] = [Infinity, Infinity];
      let bestIdx = 0;
      for (let k = 0; k < nextRuns.length; k++) {
        const edge = jump(run, nextRuns[k]!);
        const [restTotal, restMax] = nextCosts[k]!;
        const candidate: readonly [number, number] = [edge + restTotal, Math.max(edge, restMax)];
        if (
          candidate[0] < bestCost[0] ||
          (candidate[0] === bestCost[0] && candidate[1] < bestCost[1])
        ) {
          bestCost = candidate;
          bestIdx = k;
        }
      }
      choice[i]!.push(bestIdx);
      return bestCost;
    });
  }

  let bestBar1Idx = 0;
  let bestStartCost: readonly [number, number] = [Infinity, Infinity];
  candidatesPerBar[1]!.forEach((run, k) => {
    const edge = jump(first, run);
    const [restTotal, restMax] = cost[1]![k]!;
    const candidate: readonly [number, number] = [edge + restTotal, Math.max(edge, restMax)];
    if (
      candidate[0] < bestStartCost[0] ||
      (candidate[0] === bestStartCost[0] && candidate[1] < bestStartCost[1])
    ) {
      bestStartCost = candidate;
      bestBar1Idx = k;
    }
  });

  const path: (readonly ArpeggioNote[])[] = [first];
  let idx = bestBar1Idx;
  for (let i = 1; i < n; i++) {
    path.push(candidatesPerBar[i]![idx]!);
    if (i < n - 1) idx = choice[i]![idx]!;
  }
  return path;
}

/**
 * Capstone `I – vi – IV – V` solo generator inside the E-shape major position (`positions()`,
 * `majorPentatonic` box index 1): overlays each chord's triad tones on strong beats (1, 3) with
 * major-scale non-chord passing notes on weak beats (2, 4), voice-led across an 8-bar loop.
 */
export function soloCapstone(tonic: NoteName): SoloCapstoneSet {
  const box = pentatonicBoxContext(tonic, 'majorPentatonic', 1);
  const center = (box.minFret + box.maxFret) / 2;
  const byMidi = new Map<number, ArpeggioNote>();
  for (const n of scaleNeck(tonic, 'major', box.maxFret)) {
    if (n.fret < box.minFret || n.fret > box.maxFret) continue;
    const prev = byMidi.get(n.midi);
    if (!prev || Math.abs(n.fret - center) < Math.abs(prev.fret - center)) {
      byMidi.set(n.midi, n);
    }
  }
  const scaleNotes = [...byMidi.values()].sort((a, b) => a.midi - b.midi);

  const diatonic = diatonicChords({ tonic, mode: 'major' });
  const chords = [
    diatonic[0]!.chord, // I
    diatonic[5]!.chord, // vi
    diatonic[3]!.chord, // IV
    diatonic[4]!.chord, // V
  ];

  const runsForChord = (chord: Chord, dir: Direction): ArpeggioNote[][] => {
    const chordPcs = new Set(chordNotes(chord).map(pc));
    const passingNotes = scaleNotes.filter((n) => !chordPcs.has(mod(n.midi, 12)));
    const passingPcs = new Set(passingNotes.map((n) => mod(n.midi, 12)));
    return bridgedRunsForChord(chord, passingNotes, passingPcs, box.minFret, box.maxFret, dir);
  };

  const upPool = chords.map((c) => runsForChord(c, 'up'));
  const downPool = chords.map((c) => runsForChord(c, 'down'));

  const bars: SoloCapstoneBar[] = chords.map((chord, i) => {
    const ups = upPool[i]!;
    const downs = downPool[i]!;
    const up1 = ups[0]!;
    const up2 = ups.find((r) => r[0]!.midi > up1.at(-1)!.midi) ?? ups.at(-1)!;
    const down1 = downs[0]!;
    const down2 = downs.find((r) => r[0]!.midi < down1.at(-1)!.midi) ?? downs.at(-1)!;
    const up = [up1, up2] as const;
    const down = [down1, down2] as const;
    return {
      chord,
      notes: chordTonesInWindow(chord, box.minFret, box.maxFret),
      runsByDirection: {
        up,
        down,
        upDown: [...up, ...down],
      },
    };
  });

  // Two choruses of I – vi – IV – V (8 bars); `upDown` climbs across chorus 1 and descends across chorus 2.
  const eightUp = [...upPool, ...upPool];
  const eightDown = [...downPool, ...downPool];
  const eightArch = [...upPool, ...downPool];

  return {
    box: { minFret: box.minFret, maxFret: box.maxFret },
    scaleNotes,
    bars,
    runsByDirection: {
      up: smoothBarPathDP(eightUp, false),
      down: smoothBarPathDP(eightDown, false),
      upDown: smoothBarPathDP(eightArch, true),
    },
  };
}
