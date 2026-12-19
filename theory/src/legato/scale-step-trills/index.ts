import { STRINGS, type Finger, type LegatoNote, type NeckNote } from '../../core/fretboard';
import { mod, pc, scaleNotes, type NoteName } from '../../core/music';
import { homePosition, line, mapOf, noteAt, phrase, type Slot } from '../build';
import type { LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

/** The five finger pairs a hand in one position can trill, weakest last. */
export const FINGER_PAIRS: readonly (readonly [Finger, Finger])[] = [
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [3, 4],
];

export interface TrillPair {
  readonly fingers: readonly [Finger, Finger];
  readonly low: NeckNote;
  readonly high: NeckNote;
}

/**
 * Each finger pair on two notes of the natural minor scale in the home position: the first finger
 * on the root's fret, the pair's frets on the highest string where both are scale notes. In A minor
 * that is E–F (1–2), A–B (1–3), A–C (1–4), F–G (2–4) and B–C (3–4): every pair is a real step of
 * the scale, so no chromatic drill is needed.
 */
export function trillPairs(tonic: NoteName): TrillPair[] {
  const anchor = homePosition(tonic);
  const pcs = new Set(scaleNotes(tonic, 'naturalMinor').map(pc));
  return FINGER_PAIRS.map((fingers) => {
    const [a, b] = fingers.map((f) => anchor + f - 1) as [number, number];
    const string = STRINGS.slice()
      .reverse()
      .find((s) => [a, b].every((fret) => pcs.has(mod(noteAt({ string: s, fret }, tonic).midi, 12))));
    if (string === undefined) throw new Error(`no ${fingers.join('–')} pair in ${tonic}`);
    return { fingers, low: noteAt({ string, fret: a }, tonic), high: noteAt({ string, fret: b }, tonic) };
  });
}

/**
 * One pair's notes in a level's rhythm, starting at `start`:
 * 1. eighths: four notes of trill, then the lower note held two beats with vibrato;
 * 2. triplets: one pick, then the trill fills the bar;
 * 3. sixteenths: one beat of trill, the lower note on beat 2, then a rest (a burst).
 */
function trill(pair: TrillPair, level: LegatoLevelId, start: number): { notes: NeckNote[]; slots: Slot[]; fingers: Finger[] } {
  const count = level === 2 ? 12 : 5;
  const notes = Array.from({ length: count }, (_, i) => (i % 2 === 0 ? pair.low : pair.high));
  const fingers = notes.map((n) => (n === pair.low ? pair.fingers[0] : pair.fingers[1]));
  const slots = notes.map((_, i): Slot => {
    if (i < count - 1 || level === 2) return { cell: start + i, cells: 1 };
    return level === 1 ? { cell: start + i, cells: 4, vibrato: true } : { cell: start + i, cells: 2 };
  });
  return { notes, slots, fingers };
}

/** Cells each pair takes: a bar of eighths, a bar of triplets, two beats of sixteenths. */
const PAIR_CELLS: Readonly<Record<LegatoLevelId, number>> = { 1: 8, 2: 12, 3: 8 };
const PER_BEAT: Readonly<Record<LegatoLevelId, number>> = { 1: 2, 2: 3, 3: 4 };

export function trillPhrase(tonic: NoteName, level: LegatoLevelId): LegatoPhrase {
  const pairs = trillPairs(tonic);
  const notes: LegatoNote[] = [];
  const targets: number[] = [];
  pairs.forEach((pair, k) => {
    const t = trill(pair, level, k * PAIR_CELLS[level]);
    notes.push(...line(t.notes, t.slots, { fingers: t.fingers }));
    if (level !== 2) targets.push(notes.length - 1);
  });
  const anchor = homePosition(tonic);
  return phrase(notes, PER_BEAT[level], { frames: [{ index: 1, minFret: anchor, maxFret: anchor + 3 }], map: mapOf(notes), targets });
}

export const scaleStepTrills: LegatoExercise = {
  slug: 'scale-step-trills',
  group: 'foundations',
  sessions: ['legato-and-slides'],
  concepts: ['legato'],
  keys: ['A', 'E', 'G', 'C', 'D'],
  defaultLabels: 'fingers',
  levels: [
    { level: 1, subdivision: 2, bpm: 70, goalBpm: 100 },
    { level: 2, subdivision: 3, bpm: 60, goalBpm: 90 },
    { level: 3, subdivision: 4, bpm: 80, goalBpm: 120 },
  ],
  phrase: ({ tonic, level }) => trillPhrase(tonic, level),
  backing: {
    mode: 'minor',
    bars: [
      { root: '1', id: 'm7' },
      { root: '1', id: 'm7' },
      { root: '4', id: 'm7' },
      { root: '4', id: 'm7' },
    ],
    style: 'comp',
    bpm: 80,
  },
  copy: { en, vi },
};
