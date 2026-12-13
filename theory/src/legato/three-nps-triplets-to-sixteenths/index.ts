import { STRINGS, upAndDown } from '../../core/fretboard';
import type { NoteName } from '../../core/music';
import { line, MINOR_ROCK, npsPositions, phrase, positionFrame, type Slot } from '../build';
import type { LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

/** Cells of a beat in the level 3 grid: 12 holds both triplets (4 cells) and sixteenths (3). */
const GRID = 12;

/**
 * Position 1 of natural minor, three notes a string: one pick and two legato notes on each.
 * 1. Up and down in triplets: every pick on a beat.
 * 2. The same in sixteenths: three notes against four, so the picks land on 1, the "a" of 1, the
 *    "and" of 2, the "e" of 3… and line up again after three beats.
 * 3. A bar of triplets then a bar of sixteenths, without stopping, over strings 6 to 2 and back.
 */
export function tripletsToSixteenthsPhrase(tonic: NoteName, level: LegatoLevelId): LegatoPhrase {
  const [pos] = npsPositions(tonic, 1);
  const frames = [positionFrame(pos!)];
  const fingers = (notes: readonly { string: (typeof STRINGS)[number]; fret: number }[]) => notes.map((n) => pos!.finger(n));
  if (level !== 3) {
    const order = upAndDown(pos!.notes);
    const last = order.length - 1;
    const slots: Slot[] = order.map((_, i) => ({ cell: i, cells: i === last ? 2 : 1 }));
    return phrase(line(order, slots, { fingers: fingers(order) }), level === 1 ? 3 : 4, { frames });
  }
  // Strings 6 to 2 up (15 notes) and back to the second note of string 6 (13): 28 notes, a loop.
  const up = pos!.notes.filter((n) => n.string !== 1);
  const order = [...up, ...up.slice(1, -1).reverse()];
  const slots: Slot[] = order.map((_, i) => (i < 12 ? { cell: i * 4, cells: 4 } : { cell: 4 * GRID + (i - 12) * 3, cells: 3 }));
  return phrase(line(order, slots, { fingers: fingers(order) }), GRID, { frames });
}

export const threeNpsTripletsToSixteenths: LegatoExercise = {
  slug: 'three-nps-triplets-to-sixteenths',
  group: 'threePerString',
  sessions: ['three-notes-per-string'],
  concepts: ['legato', 'three-notes-per-string'],
  keys: ['A', 'B', 'C', 'D', 'G'],
  levels: [
    { level: 1, subdivision: 3, bpm: 60, goalBpm: 100 },
    { level: 2, subdivision: 4, bpm: 60, goalBpm: 92 },
    { level: 3, subdivision: 4, bpm: 60, goalBpm: 100 },
  ],
  phrase: ({ tonic, level }) => tripletsToSixteenthsPhrase(tonic, level),
  backing: MINOR_ROCK,
  copy: { en, vi },
};
