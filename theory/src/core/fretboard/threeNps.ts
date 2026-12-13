/**
 * Three-notes-per-string positions as lessons and drills use them (K2.9): the seven positions of
 * a major or natural minor scale with their notes on the neck, each string's shape (the fret gaps
 * between its three notes) and the finger that frets each note. Everything is derived from
 * `positions({ notesPerString: 3 })`; no shape is typed by hand.
 */
import { scaleNotes, type NoteName } from '../music';
import { STRINGS, type StringNumber } from './neck';
import { neckNote, type NeckNote } from './notes';
import { positions } from './positions';

export type ThreeNpsMode = 'major' | 'minor';
const SCALE_OF = { major: 'major', minor: 'naturalMinor' } as const;

export interface ThreeNpsPosition {
  /** 1–7: position k starts on degree k of the scale on string 6. */
  readonly index: number;
  readonly minFret: number;
  readonly maxFret: number;
  /** The position's 18 notes, three per string, lowest pitch first. */
  readonly notes: readonly NeckNote[];
}

/** The seven three-notes-per-string positions of a major or natural minor scale (K2.9). */
export function sevenPositions(tonic: NoteName, mode: ThreeNpsMode = 'major'): ThreeNpsPosition[] {
  const scale = SCALE_OF[mode];
  const context = scaleNotes(tonic, scale);
  return positions({ tonic, scale, notesPerString: 3 }).map((p) => ({
    index: p.index,
    minFret: p.minFret,
    maxFret: p.maxFret,
    notes: p.notes.map((n) => neckNote(n, tonic, context)),
  }));
}

/** Frets between the three notes on a string: whole–whole, whole–half or half–whole. */
export type StringShape = 'ww' | 'wh' | 'hw';

export interface StringRow {
  readonly string: StringNumber;
  readonly notes: readonly [NeckNote, NeckNote, NeckNote];
  readonly shape: StringShape;
  /** Fret gaps, low to high: [2, 2], [2, 1] or [1, 2]. */
  readonly gaps: readonly [number, number];
  /**
   * Fretting fingers, index = 1. A half step goes finger to next finger, so wh = 1-3-4 and
   * hw = 1-2-4; ww = 1-2-4 with the hand stretched across five frets.
   */
  readonly fingers: readonly [number, number, number];
}

/** The fret gaps of each shape, low to high. */
export const SHAPE_GAPS: Readonly<Record<StringShape, readonly [number, number]>> = { ww: [2, 2], wh: [2, 1], hw: [1, 2] };
export const STRING_SHAPES = Object.keys(SHAPE_GAPS) as StringShape[];
const SHAPE_OF: Readonly<Record<string, StringShape>> = Object.fromEntries(STRING_SHAPES.map((s) => [SHAPE_GAPS[s].join(','), s]));

/**
 * Fingers for three notes on one string, from the gaps between them: the first finger on the
 * lowest, the little finger on the highest, and the middle note on finger 3 only when it sits
 * further from the first than from the last (wh = 1-3-4, hw = ww = 1-2-4). Wider gaps (a
 * pentatonic three-per-string shape, 3 + 2 frets) follow the same rule with a stretch.
 */
export function threeNoteFingers(gaps: readonly [number, number]): [number, number, number] {
  return [1, gaps[0] > gaps[1] ? 3 : 2, 4];
}

/** The shape of three notes on a string, if it is one of the three diatonic shapes. */
export const shapeOf = (gaps: readonly [number, number]): StringShape | undefined => SHAPE_OF[gaps.join(',')];

/** One row per string, string 6 first. Throws if a string is not one of the three shapes. */
export function stringRows(pos: ThreeNpsPosition): StringRow[] {
  return STRINGS.map((string) => {
    const [a, b, c] = pos.notes.filter((n) => n.string === string);
    if (!a || !b || !c) throw new Error(`string ${string} does not hold three notes`);
    const gaps = [b.fret - a.fret, c.fret - b.fret] as const;
    const shape = shapeOf(gaps);
    if (!shape) throw new Error(`string ${string}: gaps ${gaps.join(',')}`);
    return { string, notes: [a, b, c], shape, gaps, fingers: threeNoteFingers(gaps) };
  });
}

/** Finger number of each note of a position, by position key '6:3'. */
export function fingerMap(pos: Pick<ThreeNpsPosition, 'notes'>): Map<string, number> {
  const out = new Map<string, number>();
  for (const string of STRINGS) {
    const row = pos.notes.filter((n) => n.string === string);
    if (row.length !== 3) continue;
    const fingers = threeNoteFingers([row[1]!.fret - row[0]!.fret, row[2]!.fret - row[1]!.fret]);
    row.forEach((n, i) => out.set(`${n.string}:${n.fret}`, fingers[i]!));
  }
  return out;
}
