import type { NeckNote } from '../../core/fretboard';
import type { NoteName } from '../../core/music';
import { line, MINOR_ROCK, npsPositions, phrase, positionFrame, type Slot } from '../build';
import type { LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

/**
 * Position 1 of natural minor, where a new string is sounded by a hammer-on from nowhere instead
 * of a pick.
 * 1. Triplets up strings 2 and 1: pick string 2, hammer string 1 from nowhere. Twice a bar.
 * 2. Triplets down the whole position: every new string starts with the little finger hammering
 *    from nowhere onto the lower string, after one pick at the top.
 * 3. Sixteenths up all six strings and back down to string 5 (32 notes, two bars) with a single
 *    pick at the start.
 */
export function nowherePhrase(tonic: NoteName, level: LegatoLevelId): LegatoPhrase {
  const [pos] = npsPositions(tonic, 1);
  const frames = [positionFrame(pos!)];
  let order: NeckNote[];
  let perBeat = 3;
  let picked: ((i: number) => boolean) | undefined;
  if (level === 1) {
    const two = [...pos!.on(2), ...pos!.on(1)];
    order = [...two, ...two, ...two, ...two];
    picked = (i) => i % 6 === 0;
  } else if (level === 2) {
    order = [...pos!.notes].reverse();
  } else {
    perBeat = 4;
    const up = pos!.notes;
    order = [...up, ...up.slice(3, -1).reverse()];
  }
  const last = order.length - 1;
  const bar = 4 * perBeat;
  const slots: Slot[] = order.map((_, i) => ({ cell: i, cells: level === 2 && i === last ? bar - (last % bar) : 1 }));
  const notes = line(order, slots, { fingers: order.map((n) => pos!.finger(n)), newString: 'nowhere', picked });
  return phrase(notes, perBeat, { frames });
}

export const hammerOnFromNowhere: LegatoExercise = {
  slug: 'hammer-on-from-nowhere',
  group: 'soloing',
  sessions: ['three-notes-per-string'],
  concepts: ['legato', 'three-notes-per-string'],
  keys: ['A', 'B', 'C', 'D', 'G'],
  levels: [
    { level: 1, subdivision: 3, bpm: 60, goalBpm: 100 },
    { level: 2, subdivision: 3, bpm: 60, goalBpm: 96 },
    { level: 3, subdivision: 4, bpm: 60, goalBpm: 100 },
  ],
  phrase: ({ tonic, level }) => nowherePhrase(tonic, level),
  backing: MINOR_ROCK,
  copy: { en, vi },
};
