import { choice, int, mulberry32, type Rng } from '@shared/core/rng';
import { burstInto, type Finger, type NeckNote } from '../../core/fretboard';
import { chordNotes, mod, pc, type Chord, type NoteName } from '../../core/music';
import { chordsIn, line, npsPositions, phrase, positionFrame, type NpsPosition, type Slot } from '../build';
import type { LegatoBacking, LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const BACKING: LegatoBacking = {
  mode: 'minor',
  bars: [
    { root: '1', id: 'minor' },
    { root: 'b7', id: 'major' },
    { root: '4', id: 'minor' },
    { root: 'b6', id: 'major' },
  ],
  style: 'rock',
  bpm: 84,
};

/** How each level phrases: the grid, which bars get a landing, what it lands on, how long a burst is. */
const PLAN: Readonly<Record<LegatoLevelId, { perBeat: number; bars: readonly number[]; tones: readonly number[]; burst: readonly [number, number] }>> = {
  // A burst every two bars onto the root (in the i and iv chords).
  1: { perBeat: 2, bars: [0, 2], tones: [0], burst: [3, 5] },
  // A burst every bar onto the 3rd or 5th of the chord it lands on.
  2: { perBeat: 3, bars: [0, 1, 2, 3], tones: [1, 2], burst: [3, 6] },
  // Sixteenth bursts with hammer-ons from nowhere, sliding into the target.
  3: { perBeat: 4, bars: [0, 1, 2, 3], tones: [1, 2], burst: [4, 7] },
};

/** Notes of position 1 on strings 1–4 that are the wanted tones of `chord` (0 root, 1 third, 2 fifth). */
function targetsIn(pos: NpsPosition, chord: Chord, tones: readonly number[], tonic: NoteName): number[] {
  const tones12 = new Set(tones.map((t) => pc(tones.length === 1 && t === 0 ? tonic : chordNotes(chord)[t]!)));
  return pos.notes.flatMap((n, i) => (n.string <= 4 && tones12.has(mod(n.midi, 12)) ? [i] : []));
}

/** One burst into a target of the bar, from below or above, `length` notes before it. */
function burst(rng: Rng, pos: NpsPosition, candidates: readonly number[], range: readonly [number, number]): NeckNote[] {
  for (let tries = 0; tries < 20; tries++) {
    const target = choice(rng, candidates);
    const length = int(rng, range[0], range[1]);
    const notes = burstInto(pos.notes, target, length, rng() < 0.5 ? 'below' : 'above');
    if (notes) return notes;
  }
  return burstInto(pos.notes, candidates[0]!, range[0], 'below') ?? burstInto(pos.notes, candidates[0]!, range[0], 'above')!;
}

/**
 * Legato as phrasing: short bursts of three to seven notes from position 1 of natural minor, each
 * ending on a target note held with vibrato on beat 1 of a bar, with rests between. Each burst
 * sits at the end of the bar before its target (the one before bar 1 at the end of the loop). A new
 * lick draws new targets, lengths and directions from the seed.
 * 1. Eighths, a burst every two bars, landing on the root.
 * 2. Triplets, a burst every bar, landing on the 3rd or 5th of the chord it lands on.
 * 3. Sixteenths: a new string going up is a hammer-on from nowhere and the last step into the
 *    target is a slide when it stays on the string.
 */
export function capstonePhrase(tonic: NoteName, level: LegatoLevelId, seed: number): LegatoPhrase {
  const plan = PLAN[level];
  const [pos] = npsPositions(tonic, 1) as [NpsPosition];
  const chords = chordsIn(tonic, BACKING.bars);
  const rng = mulberry32(seed * 101 + level);
  const bar = 4 * plan.perBeat;
  const cells = BACKING.bars.length * bar;

  // Bursts by landing bar, then laid out in time: target on the bar line, the burst just before it.
  const bursts = plan.bars.map((b) => ({ at: b * bar, notes: burst(rng, pos, targetsIn(pos, chords[b]!, plan.tones, tonic), plan.burst) }));
  const timed: { note: NeckNote; slot: Slot; start: boolean; target: boolean }[] = [];
  bursts.forEach(({ at, notes }, k) => {
    const next = bursts[k + 1]?.at ?? cells;
    const nextLength = (bursts[k + 1] ?? bursts[0]!).notes.length - 1;
    const run = notes.slice(0, -1);
    const runStart = (at - run.length + cells) % cells;
    run.forEach((note, i) => timed.push({ note, slot: { cell: runStart + i, cells: 1 }, start: i === 0, target: false }));
    const hold = next - at - nextLength - 1;
    timed.push({ note: notes[notes.length - 1]!, slot: { cell: at, cells: hold, vibrato: true }, start: false, target: true });
  });
  timed.sort((a, b) => a.slot.cell - b.slot.cell);

  const order = timed.map((t) => t.note);
  const slides = new Set<number>();
  if (level === 3) {
    timed.forEach((t, i) => {
      const prev = timed[i - 1];
      if (t.target && prev && !prev.target && prev.note.string === t.note.string) slides.add(i);
    });
  }
  const fingers: Finger[] = order.map((n) => pos.finger(n));
  for (const i of slides) fingers[i] = fingers[i - 1]!;
  const notes = line(
    order,
    timed.map((t) => t.slot),
    { fingers, slides, newString: level === 3 ? 'nowhereUp' : 'pick', picked: (i) => timed[i]!.start },
  );
  const targets = timed.flatMap((t, i) => (t.target ? [i] : []));
  return phrase(notes, plan.perBeat, { cells, chords, targets, frames: [positionFrame(pos)] });
}

export const legatoPhrasingCapstone: LegatoExercise = {
  slug: 'legato-phrasing-capstone',
  group: 'soloing',
  sessions: ['phrasing-and-motifs', 'your-first-solo'],
  concepts: ['legato'],
  keys: ['A', 'B', 'C', 'D', 'G'],
  levels: [
    { level: 1, subdivision: 2, bpm: 72, goalBpm: 112, feels: ['straight', 'shuffle'] },
    { level: 2, subdivision: 3, bpm: 66, goalBpm: 100 },
    { level: 3, subdivision: 4, bpm: 60, goalBpm: 96 },
  ],
  phrase: ({ tonic, level, seed }) => capstonePhrase(tonic, level, seed),
  newLick: [1, 2, 3],
  backing: BACKING,
  copy: { en, vi },
};
