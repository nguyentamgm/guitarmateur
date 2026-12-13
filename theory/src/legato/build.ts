/**
 * Small tools every legato exercise builds its lines with, all on top of the core: notes on the
 * neck from `neckNote()`, techniques from `techniques()`, fingers from `handFingers()`. A line is
 * written as notes plus a rhythm (cells), never as typed tab.
 */
import {
  handFingers,
  homeFret,
  neckNote,
  techniques,
  type Finger,
  type FretPos,
  type LegatoNote,
  type NeckNote,
  type StringNumber,
  type TechniqueOptions,
} from '../core/fretboard';
import { BEATS_PER_BAR } from '../core/rhythm';
import { interval, mod, pc, scaleNotes, transpose, type Chord, type NoteName, type ScaleId } from '../core/music';
import type { FretSpan, LegatoChordSpec, LegatoPhrase, MapNote } from './types';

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
  extra: { frames?: readonly FretSpan[]; map?: readonly MapNote[]; chords?: readonly Chord[]; targets?: readonly number[]; cells?: number } = {},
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
