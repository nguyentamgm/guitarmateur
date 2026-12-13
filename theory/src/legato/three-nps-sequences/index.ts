import { sequence, type NeckNote } from '../../core/fretboard';
import type { NoteName } from '../../core/music';
import { line, MINOR_ROCK, npsPositions, phrase, positionFrame, type Slot } from '../build';
import type { LegatoDirection, LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

/**
 * Sequences through position 1, picking only the first note on a new string.
 * 1. Groups of three in triplets: a group a beat.
 * 2. Groups of four in sixteenths, up or down: a group a beat.
 * 3. Groups of three in sixteenths coming down: three against four. A new string reached going
 *    up is a hammer-on from nowhere, so the pick only sounds when the line drops to a lower string.
 */
export function sequencesPhrase(tonic: NoteName, level: LegatoLevelId, direction: LegatoDirection): LegatoPhrase {
  const [pos] = npsPositions(tonic, 1);
  const run = pos!.notes;
  const id = level === 2 ? 'fours' : 'threes';
  const dir = level === 3 ? 'down' : level === 2 && direction === 'down' ? 'down' : 'up';
  const order: NeckNote[] = sequence(run.length, id, dir).map((i) => run[i]!);
  const slots: Slot[] = order.map((_, i) => ({ cell: i, cells: 1 }));
  const notes = line(order, slots, { fingers: order.map((n) => pos!.finger(n)), newString: level === 3 ? 'nowhereUp' : 'pick' });
  return phrase(notes, level === 1 ? 3 : 4, { frames: [positionFrame(pos!)] });
}

export const threeNpsSequences: LegatoExercise = {
  slug: 'three-nps-sequences',
  group: 'threePerString',
  sessions: ['three-notes-per-string', 'five-boxes-and-sequences'],
  concepts: ['legato', 'three-notes-per-string'],
  keys: ['A', 'B', 'C', 'D', 'G'],
  levels: [
    { level: 1, subdivision: 3, bpm: 60, goalBpm: 100 },
    { level: 2, subdivision: 4, bpm: 60, goalBpm: 96, directions: ['up', 'down'] },
    { level: 3, subdivision: 4, bpm: 60, goalBpm: 100 },
  ],
  phrase: ({ tonic, level, direction }) => sequencesPhrase(tonic, level, direction),
  backing: MINOR_ROCK,
  copy: { en, vi },
};
