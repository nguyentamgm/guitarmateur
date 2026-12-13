import { threeNoteFingers, type Finger, type LegatoNote, type NeckNote, type StringNumber } from '../../core/fretboard';
import type { NoteName } from '../../core/music';
import { line, phrase, rootFret, stringRun, type Slot } from '../build';
import type { LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

/** Three neighbouring scale notes on one string and the fingers their shape takes (wh 1-3-4, hw/ww 1-2-4). */
interface Cluster {
  readonly notes: readonly [NeckNote, NeckNote, NeckNote];
  readonly fingers: readonly [Finger, Finger, Finger];
}

/** The windows of three scale notes up one string from the root: each starts one degree higher. */
function clusters(tonic: NoteName, string: StringNumber, count: number): Cluster[] {
  const run = stringRun(tonic, string, rootFret(tonic, string), count + 2);
  return Array.from({ length: count }, (_, k) => {
    const notes = [run[k]!, run[k + 1]!, run[k + 2]!] as const;
    const fingers = threeNoteFingers([notes[1].fret - notes[0].fret, notes[2].fret - notes[1].fret]) as [Finger, Finger, Finger];
    return { notes, fingers };
  });
}

/** Notes of one beat from a cluster, by the cluster's positions (0 = low, 2 = high). */
const take = (c: Cluster, order: readonly number[]) => ({ notes: order.map((i) => c.notes[i]!), fingers: order.map((i) => c.fingers[i]!) });

/**
 * 1. Triplets on string 1: one shape a bar, up (h–h) on beats 1 and 3, down (p–p) on 2 and 4.
 * 2. Triplets on string 1: the window moves up a degree every beat for a bar, then back down.
 * 3. Sixteenths on string 3: 1-2-3-2 (h–h–p) moving a degree every beat, up an octave and back.
 */
export function shapesPhrase(tonic: NoteName, level: LegatoLevelId): LegatoPhrase {
  const beats: { notes: NeckNote[]; fingers: Finger[] }[] = [];
  if (level === 1) {
    for (const c of clusters(tonic, 1, 4)) for (let b = 0; b < 4; b++) beats.push(take(c, b % 2 === 0 ? [0, 1, 2] : [2, 1, 0]));
  } else if (level === 2) {
    const cs = clusters(tonic, 1, 5);
    for (const k of [0, 1, 2, 3]) beats.push(take(cs[k]!, [0, 1, 2]));
    for (const k of [4, 3, 2, 1]) beats.push(take(cs[k]!, [2, 1, 0]));
  } else {
    const cs = clusters(tonic, 3, 8);
    for (let k = 0; k < 8; k++) beats.push(take(cs[k]!, [0, 1, 2, 1]));
    for (let k = 7; k >= 0; k--) beats.push(take(cs[k]!, [2, 1, 0, 1]));
  }
  const perBeat = level === 3 ? 4 : 3;
  const notes: LegatoNote[] = beats.flatMap((b, i) =>
    line(
      b.notes,
      b.notes.map((_, j): Slot => ({ cell: i * perBeat + j, cells: 1 })),
      { fingers: b.fingers },
    ),
  );
  return phrase(notes, perBeat);
}

export const oneStringThreeNoteShapes: LegatoExercise = {
  slug: 'one-string-three-note-shapes',
  group: 'foundations',
  sessions: ['legato-and-slides', 'three-notes-per-string'],
  concepts: ['legato', 'three-notes-per-string'],
  keys: ['A', 'B', 'C'],
  levels: [
    { level: 1, subdivision: 3, bpm: 60, goalBpm: 90 },
    { level: 2, subdivision: 3, bpm: 66, goalBpm: 100 },
    { level: 3, subdivision: 4, bpm: 60, goalBpm: 96 },
  ],
  phrase: ({ tonic, level }) => shapesPhrase(tonic, level),
  backing: {
    mode: 'minor',
    bars: [
      { root: '1', id: 'minor' },
      { root: 'b6', id: 'major' },
      { root: 'b7', id: 'major' },
      { root: '1', id: 'minor' },
    ],
    style: 'rock',
    bpm: 80,
  },
  copy: { en, vi },
};
