/**
 * Small tools every legato exercise builds its lines with, all on top of the core: notes on the
 * neck from `neckNote()`, techniques from `techniques()`, fingers from `handFingers()`. A line is
 * written as notes plus a rhythm (cells), never as typed tab.
 */
import {
  fingerMap,
  handFingers,
  homeFret,
  neckNote,
  positions,
  sevenPositions,
  techniques,
  type Finger,
  type FretPos,
  type LegatoNote,
  type NeckNote,
  type StringNumber,
  type TechniqueOptions,
} from '../core/fretboard';
import { BEATS_PER_BAR } from '../core/rhythm';
import {
  interval,
  mod,
  pc,
  scaleNotes,
  transpose,
  twelveBar,
  type BluesDegree,
  type Chord,
  type NoteName,
  type ScaleId,
  type TwelveBarOptions,
} from '../core/music';
import type { FretSpan, LegatoBacking, LegatoChordSpec, LegatoPhrase, MapNote } from './types';

/** The note at a place on the neck, named and numbered in `tonic`'s `scale`. */
export const noteAt = (pos: FretPos, tonic: NoteName, scale: ScaleId = 'naturalMinor'): NeckNote =>
  neckNote(pos, tonic, scaleNotes(tonic, scale));

/**
 * Fret of the first finger for a key's home position: the root on string 6, moved up an octave
 * when it sits by the nut (E, F, F♯), so every key keeps the same shapes under four fingers.
 */
export function homePosition(tonic: NoteName): number {
  const f = homeFret(tonic, 6);
  return f < 3 ? f + 12 : f;
}

/** A rhythm slot: where a note starts and how long it lasts, in cells. */
export interface Slot {
  readonly cell: number;
  readonly cells: number;
  readonly vibrato?: boolean;
}

/** `count` notes back to back from `start`, one cell each. */
export const evenSlots = (count: number, start = 0): Slot[] => Array.from({ length: count }, (_, i) => ({ cell: start + i, cells: 1 }));

export interface LineOptions extends TechniqueOptions {
  /** Fingers, one per note; default `handFingers()`. */
  readonly fingers?: readonly Finger[];
  /** Let the little finger reach a fourth fret (`handFingers` stretch). */
  readonly stretch?: boolean;
}

/** Timed notes with their techniques and fingers. */
export function line(notes: readonly NeckNote[], slots: readonly Slot[], opts: LineOptions = {}): LegatoNote[] {
  if (slots.length !== notes.length) throw new RangeError(`${notes.length} notes, ${slots.length} slots`);
  const tech = techniques(notes, opts);
  const fingers = opts.fingers ?? handFingers(notes, { stretch: opts.stretch });
  return notes.map((n, i) => ({ ...n, ...slots[i]!, technique: tech[i]!, finger: fingers[i]! }));
}

/** Cells in a bar when a beat has `perBeat` cells. */
export const barCells = (perBeat: number): number => BEATS_PER_BAR * perBeat;

/** `cells` rounded up to whole bars. */
export const wholeBars = (cells: number, perBeat: number): number => Math.max(1, Math.ceil(cells / barCells(perBeat))) * barCells(perBeat);

/** Each place on the neck once, with the finger the line first gives it. */
export function mapOf(notes: readonly (NeckNote & { readonly finger: Finger })[]): MapNote[] {
  const seen = new Map<string, MapNote>();
  for (const n of notes) {
    const key = `${n.string}:${n.fret}`;
    if (!seen.has(key)) seen.set(key, { string: n.string, fret: n.fret, midi: n.midi, name: n.name, degree: n.degree, isTonic: n.isTonic, finger: n.finger });
  }
  return [...seen.values()];
}

/** A phrase from its line: the loop is rounded up to whole bars and the neck shows the line's notes. */
export function phrase(
  notes: readonly LegatoNote[],
  perBeat: number,
  extra: {
    frames?: readonly FretSpan[];
    map?: readonly MapNote[];
    chords?: readonly Chord[];
    targets?: readonly number[];
    cells?: number;
    startBar?: number;
  } = {},
): LegatoPhrase {
  const end = notes.reduce((m, n) => Math.max(m, n.cell + n.cells), 0);
  return {
    notes,
    perBeat,
    cells: extra.cells ?? wholeBars(end, perBeat),
    frames: extra.frames ?? [],
    map: extra.map ?? mapOf(notes),
    chords: extra.chords,
    targets: extra.targets,
    startBar: extra.startBar,
  };
}

/** The chords of a backing in a key, one per bar. */
export const chordsIn = (tonic: NoteName, bars: readonly LegatoChordSpec[]): Chord[] =>
  bars.map((b) => ({ root: transpose(tonic, interval(b.root)), id: b.id }));

/** Lowest fret at or above `min` where `string` sounds the key's root. */
export function rootFret(tonic: NoteName, string: StringNumber, min = 1): number {
  for (let f = min; f < min + 12; f++) if (noteAt({ string, fret: f }, tonic).isTonic) return f;
  throw new Error('unreachable: every 12 frets hold a root');
}

/**
 * `count` notes of `scale` climbing one string, from the first scale note at or above `fromFret`.
 * Index 0 is that note; index 7 an octave above it in a seven-note scale.
 */
export function stringRun(tonic: NoteName, string: StringNumber, fromFret: number, count: number, scale: ScaleId = 'naturalMinor'): NeckNote[] {
  const pcs = new Set(scaleNotes(tonic, scale).map((n) => pc(n)));
  const out: NeckNote[] = [];
  for (let f = fromFret; out.length < count; f++) {
    const n = noteAt({ string, fret: f }, tonic, scale);
    if (pcs.has(mod(n.midi, 12))) out.push(n);
  }
  return out;
}

/** A minor pentatonic box as a hand position: its two notes on each string, low and high. */
export interface PentaBox {
  readonly index: number;
  readonly minFret: number;
  readonly maxFret: number;
  /** Low to high pitch, two per string. */
  readonly notes: readonly NeckNote[];
  /** The two notes on a string: [lower fret, higher fret]. */
  readonly on: (string: StringNumber) => readonly [NeckNote, NeckNote];
}

/**
 * Minor pentatonic box `index` (1–5) from `positions()`, moved by octaves to sit next to box 1:
 * box 2 just above it, box 5 just below. Notes are named in the minor blues scale, so a ♭5 added
 * next to them is spelled in step (E♭ in A, not D♯).
 */
export function pentatonicBox(tonic: NoteName, index: number): PentaBox {
  const all = positions({ tonic, scale: 'minorPentatonic', notesPerString: 2 });
  const home = all[0]!.minFret;
  const raw = all[index - 1]!;
  let shift = 0;
  while (raw.minFret + shift <= home && index !== 1 && index < 4) shift += 12;
  while (raw.minFret + shift >= home && index >= 4) shift -= 12;
  if (raw.minFret + shift < 0) shift += 12;
  const notes = raw.notes.map((n) => noteAt({ string: n.string, fret: n.fret + shift }, tonic, 'minorBlues'));
  return {
    index,
    minFret: raw.minFret + shift,
    maxFret: raw.maxFret + shift,
    notes,
    on: (string) => notes.filter((n) => n.string === string) as unknown as readonly [NeckNote, NeckNote],
  };
}

/** The finger over a fret when the first finger sits on `anchor` (fret 0 is open). */
export const fingerAt = (anchor: number) => (n: Pick<NeckNote, 'fret'>): Finger =>
  n.fret === 0 ? 0 : (Math.min(4, Math.max(1, n.fret - anchor + 1)) as Finger);

/** A box as frame on the neck. */
export const boxFrame = (b: PentaBox): FretSpan => ({ index: b.index, minFret: b.minFret, maxFret: b.maxFret });

const BLUES_SPEC: Readonly<Record<BluesDegree, LegatoChordSpec>> = {
  I: { root: '1', id: 'dom7' },
  IV: { root: '4', id: 'dom7' },
  V: { root: '5', id: 'dom7' },
};

/** The 12-bar blues in dominant 7 chords (A7 D7 E7 in A), one per bar. */
export const twelveBarBlues = (opts?: TwelveBarOptions): LegatoChordSpec[] => twelveBar(opts).map((d) => BLUES_SPEC[d]);

/** A natural minor three-notes-per-string position as the hand plays it. */
export interface NpsPosition {
  readonly index: number;
  readonly minFret: number;
  readonly maxFret: number;
  /** 18 notes, lowest first. */
  readonly notes: readonly NeckNote[];
  /** The three notes on a string, low to high. */
  readonly on: (string: StringNumber) => readonly [NeckNote, NeckNote, NeckNote];
  /** The finger of a note of this position (wh = 1-3-4, hw/ww = 1-2-4). */
  readonly finger: (n: Pick<NeckNote, 'string' | 'fret'>) => Finger;
}

/**
 * Natural minor 3NPS positions `from`, `from + 1`… (`count` of them), each moved by octaves to sit
 * above the one before, so a line can climb through them. Position 1 has the root on string 6.
 */
export function npsPositions(tonic: NoteName, from: number, count = 1): NpsPosition[] {
  const all = sevenPositions(tonic, 'minor');
  const out: NpsPosition[] = [];
  for (let k = 0; k < count; k++) {
    const raw = all[(from - 1 + k) % 7]!;
    const floor = out.length > 0 ? out[out.length - 1]!.minFret : 1;
    let shift = 0;
    while (raw.minFret + shift < floor) shift += 12;
    while (out.length > 0 && raw.minFret + shift - 12 >= floor) shift -= 12;
    const notes = raw.notes.map((n) => noteAt({ string: n.string, fret: n.fret + shift }, tonic));
    const fingers = fingerMap({ notes });
    out.push({
      index: raw.index,
      minFret: raw.minFret + shift,
      maxFret: raw.maxFret + shift,
      notes,
      on: (string) => notes.filter((n) => n.string === string) as unknown as readonly [NeckNote, NeckNote, NeckNote],
      finger: (n) => fingers.get(`${n.string}:${n.fret}`) as Finger,
    });
  }
  return out;
}

/** A 3NPS position as a frame on the neck. */
export const positionFrame = (p: NpsPosition): FretSpan => ({ index: p.index, minFret: p.minFret, maxFret: p.maxFret });

/** i – ♭VI – ♭VII – i on a rock beat: the backing of the three-notes-per-string exercises. */
export const MINOR_ROCK: LegatoBacking = {
  mode: 'minor',
  bars: [
    { root: '1', id: 'minor' },
    { root: 'b6', id: 'major' },
    { root: 'b7', id: 'major' },
    { root: '1', id: 'minor' },
  ],
  style: 'rock',
  bpm: 84,
};
