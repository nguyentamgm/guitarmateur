import { handFingers, STRINGS, type LegatoNote, type NeckNote, type StringNumber } from '../../core/fretboard';
import { pc, type NoteName } from '../../core/music';
import { chordsIn, evenSlots, homePosition, line, noteAt, phrase, stringRun } from '../build';
import type { LegatoBacking, LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

/** The root on string 1 sits on the same fret as on string 6: the home position. */
const pedalFret = homePosition;

/** The open string that sounds the key's root, if there is one (A: string 5, E: string 1, D: string 4). */
export function openRootString(tonic: NoteName): StringNumber | undefined {
  return [...STRINGS].reverse().find((s) => noteAt({ string: s, fret: 0 }, tonic).isTonic);
}

const BACKING: LegatoBacking = {
  mode: 'minor',
  bars: [
    { root: '1', id: 'minor' },
    { root: 'b7', id: 'major' },
    { root: 'b6', id: 'major' },
    { root: 'b7', id: 'major' },
  ],
  style: 'rock',
  bpm: 84,
};

/**
 * 1. Eighths: the root fretted on string 1 (first finger), the next two scale notes above it
 *    picked and pulled off to it: 7p5 8p5 in A.
 * 2. Sixteenths: the open string of the root as the pedal; the other note climbs the scale on that
 *    string an octave and comes back, x p 0, so the hand never stops moving.
 * 3. Sixteenths over i – ♭VII – ♭VI – ♭VII: each bar's pedal is the chord's root on string 1, in a
 *    three-note cell (third above – pull to the pedal – hammer the second) that runs across the beat;
 *    one pick per bar.
 */
export function pedalPhrase(tonic: NoteName, level: LegatoLevelId): LegatoPhrase {
  if (level === 1) {
    const fret = pedalFret(tonic);
    const [pedal, b, c] = stringRun(tonic, 1, fret, 3);
    const order = [b!, pedal!, c!, pedal!, b!, pedal!, c!, pedal!];
    const notes = line(order, evenSlots(order.length), { fingers: handFingers(order, { anchor: fret }) });
    return phrase(notes, 2, { frames: [{ index: 1, minFret: fret, maxFret: fret + 3 }] });
  }
  if (level === 2) {
    const string = openRootString(tonic) ?? 1;
    const open = noteAt({ string, fret: 0 }, tonic);
    const run = stringRun(tonic, string, 1, 7);
    const climb = [...run, ...run.slice(0, -1).reverse()];
    const order = climb.flatMap((x) => [x, open]);
    const slots = evenSlots(order.length);
    slots[slots.length - 1] = { cell: order.length - 1, cells: 32 - (order.length - 1) };
    return phrase(line(order, slots), 4);
  }
  const chords = chordsIn(tonic, BACKING.bars);
  const fret = pedalFret(tonic);
  const notes: LegatoNote[] = chords.flatMap((chord, bar) => {
    const pedalAt = fret - ((pc(tonic) - pc(chord.root) + 12) % 12);
    const [pedal, next, third] = stringRun(tonic, 1, pedalAt, 3) as [NeckNote, NeckNote, NeckNote];
    const cell = [third, pedal, next];
    const order = Array.from({ length: 16 }, (_, i) => cell[i % 3]!);
    const slots = evenSlots(16, bar * 16);
    return line(order, slots, { fingers: handFingers(order, { anchor: pedalAt, stretch: true }) });
  });
  return phrase(notes, 4, { chords });
}

export const pedalToneLegato: LegatoExercise = {
  slug: 'pedal-tone-legato',
  group: 'foundations',
  sessions: ['legato-and-slides'],
  concepts: ['legato'],
  keys: ['A', 'E', 'D'],
  levels: [
    { level: 1, subdivision: 2, bpm: 72, goalBpm: 120, feels: ['straight', 'shuffle'] },
    { level: 2, subdivision: 4, bpm: 60, goalBpm: 100 },
    { level: 3, subdivision: 4, bpm: 66, goalBpm: 112 },
  ],
  phrase: ({ tonic, level }) => pedalPhrase(tonic, level),
  backing: BACKING,
  copy: { en, vi },
};
