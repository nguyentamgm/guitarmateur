import { sequence, upAndDown, type NeckNote } from '../../core/fretboard';
import type { NoteName } from '../../core/music';
import { boxFrame, evenSlots, fingerAt, line, pentatonicBox, phrase, type Slot } from '../build';
import type { LegatoDirection, LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

/** Slots one cell each, the last note held `hold` cells. */
function heldEnd(count: number, hold: number): Slot[] {
  const slots = evenSlots(count);
  slots[count - 1] = { cell: count - 1, cells: hold, vibrato: true };
  return slots;
}

/**
 * Box 1 of minor pentatonic, two notes a string: only the first note on each string is picked.
 * 1. Straight through the box in eighths (up, down or both), the last note held.
 * 2. Groups of three (1-2-3, 2-3-4…) in triplets: one group a beat, so the picks move inside it.
 * 3. Groups of four in triplets, down: four against three, back on beat 1 after three groups.
 */
export function groupingsPhrase(tonic: NoteName, level: LegatoLevelId, direction: LegatoDirection): LegatoPhrase {
  const box = pentatonicBox(tonic, 1);
  const run = box.notes;
  const timed = (notes: readonly NeckNote[], slots: readonly Slot[], perBeat: number) =>
    phrase(line(notes, slots, { fingers: notes.map(fingerAt(box.minFret)) }), perBeat, { frames: [boxFrame(box)] });
  if (level === 1) {
    const order = direction === 'upDown' ? upAndDown(run) : direction === 'down' ? [...run].reverse() : [...run];
    const count = order.length;
    return timed(order, heldEnd(count, 8 - ((count - 1) % 8)), 2);
  }
  if (level === 2) {
    const order = sequence(run.length, 'threes', direction === 'down' ? 'down' : 'up').map((i) => run[i]!);
    return timed(order, evenSlots(order.length), 3);
  }
  const order = sequence(run.length, 'fours', 'down').map((i) => run[i]!);
  return timed(order, evenSlots(order.length), 3);
}

export const pentatonicBoxGroupings: LegatoExercise = {
  slug: 'pentatonic-box-groupings',
  group: 'pentatonic',
  sessions: ['minor-pentatonic-box', 'five-boxes-and-sequences'],
  concepts: ['legato'],
  keys: ['A', 'B', 'C', 'D', 'G'],
  levels: [
    { level: 1, subdivision: 2, bpm: 80, goalBpm: 132, directions: ['upDown', 'up', 'down'], feels: ['straight', 'shuffle'] },
    { level: 2, subdivision: 3, bpm: 60, goalBpm: 100, directions: ['up', 'down'] },
    { level: 3, subdivision: 3, bpm: 60, goalBpm: 108 },
  ],
  phrase: ({ tonic, level, direction }) => groupingsPhrase(tonic, level, direction),
  backing: {
    mode: 'minor',
    bars: [
      { root: '1', id: 'm7' },
      { root: '1', id: 'm7' },
      { root: '4', id: 'm7' },
      { root: '1', id: 'm7' },
    ],
    style: 'shuffle',
    bpm: 80,
  },
  copy: { en, vi },
};
