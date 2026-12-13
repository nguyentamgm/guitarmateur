import type { NeckNote } from '../../core/fretboard';
import type { NoteName } from '../../core/music';
import { boxFrame, fingerAt, line, pentatonicBox, phrase, type PentaBox } from '../build';
import type { LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

/** A note with the box whose fingering plays it. */
type Step = readonly [NeckNote, PentaBox];

/** Lower and upper note of a box on a string. */
const lo = (b: PentaBox, s: 1 | 2 | 3 | 4 | 5 | 6): Step => [b.on(s)[0], b];
const hi = (b: PentaBox, s: 1 | 2 | 3 | 4 | 5 | 6): Step => [b.on(s)[1], b];

/**
 * From box 1 into box 2 on a slide, and back; level 3 starts in box 5 below.
 * Every slide is played by the finger that held the note before it, so the hand arrives already in
 * the next box's fingering (in A: finger 3 from fret 7 to 9 on string 3 is box 2's third finger).
 * 1. Eighths up box 1, slide into box 2 on string 3, up to the root on string 2.
 * 2. Triplets: the same into box 2, then back down with a slide on string 3 to the root on string 6.
 * 3. Triplets from box 5 through box 1 to box 2 and back, two slides each way.
 */
export function connectPhrase(tonic: NoteName, level: LegatoLevelId): LegatoPhrase {
  const [b5, b1, b2] = [pentatonicBox(tonic, 5), pentatonicBox(tonic, 1), pentatonicBox(tonic, 2)];
  // Box 5 is played 1-3 from its note on string 6, so the slide on string 5 keeps finger 3.
  const anchor = (b: PentaBox) => (b === b5 ? b.on(6)[0].fret : b.minFret);
  let steps: Step[];
  let perBeat = 3;
  if (level === 1) {
    perBeat = 2;
    steps = [lo(b1, 6), hi(b1, 6), lo(b1, 5), hi(b1, 5), lo(b1, 4), hi(b1, 4), lo(b1, 3), hi(b1, 3), hi(b2, 3), lo(b2, 2), hi(b2, 2)];
  } else if (level === 2) {
    steps = [
      lo(b1, 4), hi(b1, 4), lo(b1, 3), hi(b1, 3), hi(b2, 3), lo(b2, 2), hi(b2, 2), lo(b2, 2),
      hi(b2, 3), hi(b1, 3), lo(b1, 3), hi(b1, 4), lo(b1, 4), hi(b1, 5), lo(b1, 5), hi(b1, 6), lo(b1, 6),
    ];
  } else {
    steps = [
      lo(b5, 6), hi(b5, 6), lo(b5, 5), hi(b5, 5), hi(b1, 5), lo(b1, 4), hi(b1, 4), lo(b1, 3), hi(b1, 3), hi(b2, 3), lo(b2, 2), hi(b2, 2),
      lo(b2, 2), hi(b2, 3), hi(b1, 3), lo(b1, 3), hi(b1, 4), lo(b1, 4), hi(b1, 5), hi(b5, 5), lo(b5, 5), hi(b5, 6),
    ];
  }
  const notes = steps.map(([n]) => n);
  // A note one scale step from the one before on the same string, in another box, is the slide.
  const slides = new Set(steps.flatMap(([n, b], i) => (i > 0 && steps[i - 1]![1] !== b && steps[i - 1]![0].string === n.string ? [i] : [])));
  const last = notes.length - 1;
  const hold = 4 * perBeat - (last % (4 * perBeat));
  const slots = notes.map((_, i) => (i === last ? { cell: i, cells: hold, vibrato: true } : { cell: i, cells: 1 }));
  const fingers = steps.map(([n, b]) => fingerAt(anchor(b))(n));
  const boxes = level === 3 ? [b5, b1, b2] : [b1, b2];
  return phrase(line(notes, slots, { fingers, slides }), perBeat, { frames: boxes.map(boxFrame), targets: [last] });
}

export const pentatonicSlideConnect: LegatoExercise = {
  slug: 'pentatonic-slide-connect',
  group: 'pentatonic',
  sessions: ['five-boxes-and-sequences'],
  concepts: ['legato'],
  keys: ['A', 'B', 'C', 'D', 'G'],
  levels: [
    { level: 1, subdivision: 2, bpm: 72, goalBpm: 120, feels: ['straight', 'shuffle'] },
    { level: 2, subdivision: 3, bpm: 60, goalBpm: 96 },
    { level: 3, subdivision: 3, bpm: 66, goalBpm: 108 },
  ],
  phrase: ({ tonic, level }) => connectPhrase(tonic, level),
  backing: {
    mode: 'minor',
    bars: [
      { root: '1', id: 'm7' },
      { root: 'b7', id: 'major' },
      { root: 'b6', id: 'major' },
      { root: 'b7', id: 'major' },
    ],
    style: 'rock',
    bpm: 84,
  },
  copy: { en, vi },
};
