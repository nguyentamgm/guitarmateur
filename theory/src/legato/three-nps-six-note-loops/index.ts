import type { Finger, NeckNote } from '../../core/fretboard';
import type { NoteName } from '../../core/music';
import { line, MINOR_ROCK, npsPositions, phrase, positionFrame, type NpsPosition, type Slot } from '../build';
import type { LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

/** The six-note cell of a level in one position (1 2 3 = the three notes of a string, low to high). */
function cell(pos: NpsPosition, level: LegatoLevelId): NeckNote[] {
  const [a, b, c] = pos.on(1);
  if (level === 1) return [a, b, c, b, a, b];
  const [d, e, f] = pos.on(2);
  return [d, e, f, c, b, a];
}

/**
 * A six-note cell looped for endurance; each cell starts with a pick.
 * 1. One string, 1-2-3-2-1-2 (h h p p h), in triplets: two beats a cell.
 * 2. Two strings, three up string 2 (h h) and three down string 1 (p p), in triplets.
 * 3. The two-string cell in sixteenths, six against four, moving up a position every bar
 *    (positions 1, 2, 3, then 2) and cut off at the bar line.
 */
export function sixNoteLoopPhrase(tonic: NoteName, level: LegatoLevelId): LegatoPhrase {
  if (level !== 3) {
    const [pos] = npsPositions(tonic, 1);
    const one = cell(pos!, level);
    const notes = Array.from({ length: 24 }, (_, i) => one[i % 6]!);
    const picked = (i: number) => i % 6 === 0;
    const slots: Slot[] = notes.map((_, i) => ({ cell: i, cells: 1 }));
    return phrase(line(notes, slots, { fingers: notes.map((n) => pos!.finger(n)), picked }), 3, { frames: [positionFrame(pos!)] });
  }
  const positions = npsPositions(tonic, 1, 3);
  const order = [positions[0]!, positions[1]!, positions[2]!, positions[1]!];
  const notes: NeckNote[] = [];
  const fingers: Finger[] = [];
  const starts = new Set<number>();
  for (const pos of order) {
    const one = cell(pos, 3);
    for (let i = 0; i < 16; i++) {
      if (i % 6 === 0) starts.add(notes.length);
      notes.push(one[i % 6]!);
      fingers.push(pos.finger(one[i % 6]!));
    }
  }
  const slots: Slot[] = notes.map((_, i) => ({ cell: i, cells: 1 }));
  return phrase(line(notes, slots, { fingers, picked: (i) => starts.has(i) }), 4, { frames: positions.map(positionFrame) });
}

export const threeNpsSixNoteLoops: LegatoExercise = {
  slug: 'three-nps-six-note-loops',
  group: 'threePerString',
  sessions: ['three-notes-per-string'],
  concepts: ['legato', 'three-notes-per-string'],
  keys: ['A', 'B', 'C', 'D', 'G'],
  levels: [
    { level: 1, subdivision: 3, bpm: 60, goalBpm: 120 },
    { level: 2, subdivision: 3, bpm: 66, goalBpm: 120 },
    { level: 3, subdivision: 4, bpm: 60, goalBpm: 100 },
  ],
  phrase: ({ tonic, level }) => sixNoteLoopPhrase(tonic, level),
  backing: MINOR_ROCK,
  copy: { en, vi },
};
