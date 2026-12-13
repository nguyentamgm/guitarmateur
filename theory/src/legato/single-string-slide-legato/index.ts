import type { Finger, LegatoNote, NeckNote } from '../../core/fretboard';
import type { NoteName } from '../../core/music';
import { homePosition, line, phrase, rootFret, stringRun, type Slot } from '../build';
import type { LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

/** Finger of the upper note of a slide group: the index slides, the next finger over hammers. */
const upper = (low: NeckNote, high: NeckNote): Finger => (high.fret - low.fret === 1 ? 2 : 3);

/**
 * One group of three scale notes, the hand moving on the slide:
 * going up, pick a, slide the first finger up to b, hammer c;
 * going down, pick c, pull-off to b (first finger), slide it down to a.
 * The next group starts on the note this one ended on, picked again.
 */
function group(run: readonly NeckNote[], from: number, up: boolean): { notes: NeckNote[]; fingers: Finger[]; slide: number } {
  if (up) {
    const [a, b, c] = [run[from]!, run[from + 1]!, run[from + 2]!];
    return { notes: [a, b, c], fingers: [1, 1, upper(b, c)], slide: 1 };
  }
  const [c, b, a] = [run[from]!, run[from - 1]!, run[from - 2]!];
  return { notes: [c, b, a], fingers: [upper(b, c), 1, 1], slide: 2 };
}

/** Groups back to back, one note a cell from `start`, each its own pick. */
function groups(run: readonly NeckNote[], starts: readonly (readonly [number, boolean])[], start = 0): LegatoNote[] {
  const out: LegatoNote[] = [];
  for (const [from, up] of starts) {
    const g = group(run, from, up);
    const slots = g.notes.map((_, j): Slot => ({ cell: start + out.length + j, cells: 1 }));
    out.push(...line(g.notes, slots, { fingers: g.fingers, slides: new Set([g.slide]) }));
  }
  return out;
}

/**
 * 1. Eighths up string 1 from the root: two groups, the fifth held with vibrato.
 * 2. Triplets on string 2 from its lowest scale note: four groups up and four down, one a beat.
 * 3. Sixteenths down string 3 from the root an octave up, pull-offs and slides, landing on the
 *    root on beat 1 of the next bar with vibrato.
 */
export function slidePhrase(tonic: NoteName, level: LegatoLevelId): LegatoPhrase {
  if (level === 1) {
    const run = stringRun(tonic, 1, homePosition(tonic), 5);
    const notes = groups(run, [
      [0, true],
      [2, true],
    ]);
    const last = notes.length - 1;
    notes[last] = { ...notes[last]!, cells: 8 - last, vibrato: true };
    return phrase(notes, 2, { targets: [last] });
  }
  if (level === 2) {
    const run = stringRun(tonic, 2, 1, 9);
    const notes = groups(run, [
      [0, true],
      [2, true],
      [4, true],
      [6, true],
      [8, false],
      [6, false],
      [4, false],
      [2, false],
    ]);
    return phrase(notes, 3);
  }
  const run = stringRun(tonic, 3, rootFret(tonic, 3), 8);
  const down = groups(
    run,
    [
      [7, false],
      [5, false],
      [3, false],
    ],
    6,
  );
  const [second, root] = [run[1]!, run[0]!];
  const landing = line([second, root], [{ cell: 15, cells: 1 }, { cell: 16, cells: 8, vibrato: true }], { fingers: [upper(root, second), 1] });
  const notes = [...down, ...landing];
  return phrase(notes, 4, { cells: 32, targets: [notes.length - 1] });
}

export const singleStringSlideLegato: LegatoExercise = {
  slug: 'single-string-slide-legato',
  group: 'foundations',
  sessions: ['legato-and-slides', 'melody-by-ear'],
  concepts: ['legato'],
  keys: ['A', 'B', 'C', 'D'],
  levels: [
    { level: 1, subdivision: 2, bpm: 72, goalBpm: 110, feels: ['straight', 'shuffle'] },
    { level: 2, subdivision: 3, bpm: 60, goalBpm: 96 },
    { level: 3, subdivision: 4, bpm: 66, goalBpm: 108 },
  ],
  phrase: ({ tonic, level }) => slidePhrase(tonic, level),
  backing: {
    mode: 'minor',
    bars: [
      { root: 'b7', id: 'major' },
      { root: '1', id: 'minor' },
      { root: 'b6', id: 'major' },
      { root: '1', id: 'minor' },
    ],
    style: 'rock',
    bpm: 80,
  },
  copy: { en, vi },
};
