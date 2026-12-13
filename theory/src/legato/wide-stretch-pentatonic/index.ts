import { fingerMap, positions, STRINGS, upAndDown, type Finger, type NeckNote, type StringNumber } from '../../core/fretboard';
import type { NoteName } from '../../core/music';
import { line, MINOR_ROCK, noteAt, phrase, type Slot } from '../build';
import type { FretSpan, LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

/**
 * Minor pentatonic with three notes on every string: two neighbouring boxes joined into one
 * diagonal shape, gaps of two and three frets, fingers 1, 2 or 3, and 4 (`fingerMap`).
 * 1. Triplets on the two strings that sit nearest fret 12 (narrow frets, an easier stretch): up both,
 *    back down both.
 * 2. Triplets up and down all six strings.
 * 3. Groups of six (two strings) moving up a string at a time, in sixteenths: six against four.
 *    Keys lower on the neck stretch wider.
 */
export function widePhrase(tonic: NoteName, level: LegatoLevelId): LegatoPhrase {
  const pos = positions({ tonic, scale: 'minorPentatonic', notesPerString: 3 })[0]!;
  const notes = pos.notes.map((n) => noteAt({ string: n.string, fret: n.fret }, tonic, 'minorPentatonic'));
  const fingers = fingerMap({ notes });
  const on = (s: StringNumber) => notes.filter((n) => n.string === s);
  const fingerOf = (n: NeckNote) => fingers.get(`${n.string}:${n.fret}`) as Finger;
  let order: NeckNote[];
  let perBeat = 3;
  let picked: ((i: number) => boolean) | undefined;
  if (level === 1) {
    const pairs = STRINGS.slice(0, -1).map((s) => [s, (s - 1) as StringNumber] as const);
    const [low, high] = pairs.reduce((best, p) => (Math.abs(on(p[0])[0]!.fret - 12) < Math.abs(on(best[0])[0]!.fret - 12) ? p : best));
    const up = [...on(low), ...on(high)];
    order = [...up, ...up.slice(0, -1).reverse()];
  } else if (level === 2) {
    order = upAndDown(notes);
  } else {
    perBeat = 4;
    order = STRINGS.slice(0, -1).flatMap((s) => [...on(s), ...on((s - 1) as StringNumber)]);
    picked = (i) => i % 6 === 0;
  }
  const last = order.length - 1;
  const bar = 4 * perBeat;
  const slots: Slot[] = order.map((_, i) => ({ cell: i, cells: i === last ? bar - (last % bar) : 1 }));
  const used = new Set(order.map((n) => n.fret));
  const frame: FretSpan = { index: 1, minFret: Math.min(...used), maxFret: Math.max(...used) };
  return phrase(line(order, slots, { fingers: order.map(fingerOf), picked }), perBeat, { frames: [frame] });
}

export const wideStretchPentatonic: LegatoExercise = {
  slug: 'wide-stretch-pentatonic',
  group: 'soloing',
  sessions: ['pentatonic-keys-and-modes', 'three-notes-per-string'],
  concepts: ['legato', 'three-notes-per-string'],
  // Keys whose shape stays on a 22-fret neck: it runs 17 frets above the root on string 6.
  keys: ['A', 'G', 'F♯', 'F'],
  levels: [
    { level: 1, subdivision: 3, bpm: 56, goalBpm: 92 },
    { level: 2, subdivision: 3, bpm: 60, goalBpm: 100 },
    { level: 3, subdivision: 4, bpm: 56, goalBpm: 92 },
  ],
  phrase: ({ tonic, level }) => widePhrase(tonic, level),
  backing: MINOR_ROCK,
  copy: { en, vi },
};
