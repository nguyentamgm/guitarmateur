import type { NeckNote } from '../../core/fretboard';
import type { NoteName } from '../../core/music';
import { boxFrame, chordsIn, fingerAt, line, pentatonicBox, phrase, twelveBarBlues, type Slot } from '../build';
import type { LegatoBacking, LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const BACKING: LegatoBacking = { mode: 'major', bars: twelveBarBlues(), style: 'shuffle', bpm: 84 };

/** The IV chord starts bar 5 of the 12-bar: level 3 runs bars 1–4 and lands there. */
const IV_BAR = 4;

/** `cell` repeated `count` notes long from cell 0, one cell a note, then `land` held from the next cell. */
function repeat(cell: readonly NeckNote[], count: number, land: NeckNote, hold: number) {
  const notes = Array.from({ length: count }, (_, i) => cell[i % cell.length]!);
  const slots: Slot[] = notes.map((_, i) => ({ cell: i, cells: 1 }));
  return { notes: [...notes, land], slots: [...slots, { cell: count, cells: hold, vibrato: true }] };
}

/**
 * A repeating lick in box 1 on the top strings (in A: C A on string 1, G on string 2…), then the root.
 * 1. Three notes in triplets, 8p5 | 8: the lick fits the beat. A bar of it, then the root.
 * 2. Four notes in triplets, 5h8p5 | 8: the lick starts on a new part of the beat each time and
 *    comes back to beat 1 after three licks. A bar of it, then the root.
 * 3. Six notes on three strings in sixteenths, 8p5 8p5 7p5: across the bar lines for four bars,
 *    cut off to land on the IV chord's root on beat 1 of bar 5.
 */
export function repeatingPhrase(tonic: NoteName, level: LegatoLevelId): LegatoPhrase {
  const box = pentatonicBox(tonic, 1);
  const [s1, s2, s3] = [box.on(1), box.on(2), box.on(3)];
  const frames = [boxFrame(box)];
  const build = (r: ReturnType<typeof repeat>, perBeat: number, extra = {}) =>
    phrase(line(r.notes, r.slots, { fingers: r.notes.map(fingerAt(box.minFret)) }), perBeat, {
      frames,
      targets: [r.notes.length - 1],
      ...extra,
    });
  if (level === 1) return build(repeat([s1[1], s1[0], s2[1]], 12, s1[0], 6), 3);
  if (level === 2) return build(repeat([s1[0], s1[1], s1[0], s2[1]], 12, s1[0], 6), 3);
  const r = repeat([s1[1], s1[0], s2[1], s2[0], s3[1], s3[0]], IV_BAR * 16, s3[1], 8);
  return build(r, 4, { cells: (IV_BAR + 1) * 16, startBar: 0, chords: chordsIn(tonic, BACKING.bars.slice(0, IV_BAR + 1)) });
}

export const bluesRockRepeatingLicks: LegatoExercise = {
  slug: 'blues-rock-repeating-licks',
  group: 'pentatonic',
  sessions: ['first-blues-licks', 'shuffle-and-twelve-bar'],
  concepts: ['legato'],
  keys: ['A', 'C', 'D', 'G', 'F'],
  levels: [
    { level: 1, subdivision: 3, bpm: 66, goalBpm: 100 },
    { level: 2, subdivision: 3, bpm: 66, goalBpm: 108 },
    { level: 3, subdivision: 4, bpm: 60, goalBpm: 96, backingStyle: 'rock' },
  ],
  phrase: ({ tonic, level }) => repeatingPhrase(tonic, level),
  backing: BACKING,
  copy: { en, vi },
};
