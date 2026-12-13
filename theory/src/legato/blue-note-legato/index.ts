import type { Finger, NeckNote } from '../../core/fretboard';
import type { NoteName } from '../../core/music';
import { boxFrame, chordsIn, line, noteAt, pentatonicBox, phrase, twelveBarBlues, type Slot } from '../build';
import type { LegatoBacking, LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const BACKING: LegatoBacking = { mode: 'major', bars: twelveBarBlues(), style: 'shuffle', bpm: 80 };

/** Level 3 starts over the IV chord of bar 6 and lands on bar 7, where the I chord comes back. */
const LEVEL3_BAR = 5;

/**
 * The blue note ♭5 between 4 and 5, three frets side by side under fingers 1-2-3 (in A: D, E♭, E).
 * 1. String 5 in box 1, triplets: 4 h♭5 as a pickup, the 5 landing on the beat; twice a bar.
 * 2. String 3 to string 2: 4 h♭5, then the 5 picked on string 2 and held; down again ♭5 p4 p♭3,
 *    then the root on string 4.
 * 3. Sixteenths over IV → I: the 4 held, then ♭3 h4 h♭5 h5 p♭5 p4 p♭3 on string 3 with one pick,
 *    and the root on string 4 on beat 1 of the I bar.
 */
export function blueNotePhrase(tonic: NoteName, level: LegatoLevelId): LegatoPhrase {
  const box = pentatonicBox(tonic, 1);
  const frames = [boxFrame(box)];
  const up = (n: NeckNote, frets: number) => noteAt({ string: n.string, fret: n.fret + frets }, tonic, 'minorBlues');
  const at = (notes: readonly NeckNote[], slots: readonly Slot[], fingers: readonly Finger[]) => line(notes, slots, { fingers });
  if (level === 1) {
    const [four, five] = box.on(5);
    const flat5 = up(four, 1);
    const half = (start: number): Slot[] => [
      { cell: start + 1, cells: 1 },
      { cell: start + 2, cells: 1 },
      { cell: start + 3, cells: 3, vibrato: true },
    ];
    const notes = [...at([four, flat5, five], half(0), [1, 2, 3]), ...at([four, flat5, five], half(6), [1, 2, 3])];
    return phrase(notes, 3, { frames, targets: [2, 5] });
  }
  const [flat3, four] = box.on(3);
  const flat5 = up(four, 1);
  const [five] = box.on(2);
  const [, root] = box.on(4);
  if (level === 2) {
    const notes = at(
      [four, flat5, five, flat5, four, flat3, root],
      [
        { cell: 0, cells: 1 },
        { cell: 1, cells: 1 },
        { cell: 2, cells: 4, vibrato: true },
        { cell: 6, cells: 1 },
        { cell: 7, cells: 1 },
        { cell: 8, cells: 1 },
        { cell: 9, cells: 3, vibrato: true },
      ],
      [3, 4, 1, 4, 3, 1, 3],
    );
    return phrase(notes, 3, { frames, targets: [2, 6] });
  }
  const top = up(four, 2);
  const order = [four, flat3, four, flat5, top, flat5, four, flat3, root];
  // The 4 rings to the last sixteenth of beat 3, so the 5 falls on beat 4 and the run ends on beat 1.
  const slots: Slot[] = [
    { cell: 0, cells: 9, vibrato: true },
    ...order.slice(1, -1).map((_, i) => ({ cell: 9 + i, cells: 1 })),
    { cell: 16, cells: 8, vibrato: true },
  ];
  const notes = at(order, slots, [2, 1, 2, 3, 4, 3, 2, 1, 3]);
  return phrase(notes, 4, {
    cells: 32,
    frames: [{ ...frames[0]!, maxFret: Math.max(box.maxFret, top.fret) }],
    targets: [notes.length - 1],
    startBar: LEVEL3_BAR,
    chords: chordsIn(tonic, BACKING.bars.slice(LEVEL3_BAR, LEVEL3_BAR + 2)),
  });
}

export const blueNoteLegato: LegatoExercise = {
  slug: 'blue-note-legato',
  group: 'pentatonic',
  sessions: ['the-blue-note'],
  concepts: ['legato'],
  keys: ['A', 'C', 'D', 'G', 'F'],
  levels: [
    { level: 1, subdivision: 3, bpm: 60, goalBpm: 96 },
    { level: 2, subdivision: 3, bpm: 66, goalBpm: 104 },
    { level: 3, subdivision: 4, bpm: 60, goalBpm: 92, backingStyle: 'rock' },
  ],
  phrase: ({ tonic, level }) => blueNotePhrase(tonic, level),
  backing: BACKING,
  copy: { en, vi },
};
