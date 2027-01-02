/**
 * Spot the slip: the app plays a short window of a level's line, and most rounds put one slip in
 * it, like a learner's slip. The learner finds the note, or says the round was clean. Every slip is
 * on a legato note (hammer-on, pull-off, slide) whose sound starts inside the window. A slip on a
 * picked note can't be heard: picking it again changes nothing. Pure: the caller plays the notes
 * through `legatoPlan()`, and the score is kept for the visit only.
 */
import { choice, type Rng } from '@shared/core/rng';
import { isLegato } from '../core/audio';
import type { LegatoNote } from '../core/fretboard';
import { mod } from '../core/music';
import { BEATS_PER_BAR } from '../core/rhythm';
import type { LegatoLevel, LegatoPhrase } from './types';

/** `extraPick`: the pick sounds a note the hand should play alone. `late`: a legato note arrives late. */
export type SlipKind = 'extraPick' | 'late';
export const SLIP_KINDS: readonly SlipKind[] = ['extraPick', 'late'];

export interface Slip {
  readonly kind: SlipKind;
  /** Index into `phrase.notes`. */
  readonly index: number;
}

/** What the learner answers: the index of the note that slipped, or that the round was clean. */
export type SlipAnswer = number | 'clean';

/** The stretch of the line a round plays: cells `from` (inclusive) to `to` (exclusive), in whole beats. */
export interface SlipWindow {
  readonly from: number;
  readonly to: number;
  /** The level's start tempo: a round never plays at the Speed up tempo. */
  readonly bpm: number;
  /** How long the window lasts at `bpm`. Swing moves notes inside a beat, not the beats. */
  readonly seconds: number;
}

/** About one round in four is clean, so "It was clean" is a real answer. */
export const CLEAN_CHANCE = 0.25;
/** A late note arrives a third of a cell after its place. */
export const LATE_BY = 1 / 3;

/** Beats in a window: two, or a whole bar when a beat holds only two notes. */
export const windowBeats = (perBeat: number): number => (perBeat === 2 ? BEATS_PER_BAR : 2);

const legato = (n: LegatoNote): boolean => isLegato(n.technique);

/** Indexes into `phrase.notes` of the notes that start inside the window. */
export function windowNotes(phrase: LegatoPhrase, window: Pick<SlipWindow, 'from' | 'to'>): number[] {
  return phrase.notes.flatMap((n, i) => (n.cell >= window.from && n.cell < window.to ? [i] : []));
}

const inside = (phrase: LegatoPhrase, from: number, to: number): number[] => windowNotes(phrase, { from, to });

/** Notes in the window that can slip: legato notes whose previous note also starts in the window. */
export function slipCandidates(phrase: LegatoPhrase, window: Pick<SlipWindow, 'from' | 'to'>): number[] {
  return inside(phrase, window.from, window.to).filter((i) => {
    const prev = phrase.notes[i - 1];
    return i > 0 && legato(phrase.notes[i]!) && prev !== undefined && prev.cell >= window.from;
  });
}

/**
 * A window of whole beats at the level's start tempo, with at least one note that can slip. Windows
 * whose first note starts its own sound are preferred: a legato first note would join a sound from
 * before the window. `seed` picks among them (0 is the first). Undefined when no window can slip.
 */
export function slipWindow(phrase: LegatoPhrase, level: Pick<LegatoLevel, 'bpm'>, seed: number): SlipWindow | undefined {
  const beats = windowBeats(phrase.perBeat);
  const length = beats * phrase.perBeat;
  const open: number[] = [];
  const clean: number[] = [];
  for (let from = 0; from + length <= phrase.cells; from += phrase.perBeat) {
    if (slipCandidates(phrase, { from, to: from + length }).length === 0) continue;
    open.push(from);
    const first = inside(phrase, from, from + length)[0];
    if (first !== undefined && !legato(phrase.notes[first]!)) clean.push(from);
  }
  const starts = clean.length > 0 ? clean : open;
  if (starts.length === 0) return undefined;
  const from = starts[mod(seed, starts.length)]!;
  return { from, to: from + length, bpm: level.bpm, seconds: (beats * 60) / level.bpm };
}

/**
 * The next round: a slip, or null for a clean round. There are never two clean rounds in a row,
 * and a slip doesn't repeat the previous round's note when the window has another. `previous` is
 * undefined on the first round.
 */
export function slipQuestion(phrase: LegatoPhrase, window: Pick<SlipWindow, 'from' | 'to'>, rng: Rng, previous?: Slip | null): Slip | null {
  const candidates = slipCandidates(phrase, window);
  if (candidates.length === 0) return null;
  if (previous !== null && rng() < CLEAN_CHANCE) return null;
  const fresh = previous ? candidates.filter((i) => i !== previous.index) : candidates;
  return { kind: choice(rng, SLIP_KINDS), index: choice(rng, fresh.length > 0 ? fresh : candidates) };
}

/**
 * The line with one legato note `by` cells late. The note before it rings on, so the hand still
 * plays it legato, and the note after keeps its place. Fractional cells are fine:
 * `legatoPlan()` and `planGlide()` time a glide point at any cell.
 */
export function lateSlip(notes: readonly LegatoNote[], index: number, by = LATE_BY): LegatoNote[] {
  const n = notes[index];
  if (!n || index === 0 || !legato(n)) throw new RangeError(`note ${index} is not a legato note after another`);
  if (by <= 0 || by >= n.cells) throw new RangeError(`late by ${by} of a ${n.cells}-cell note`);
  return notes.map((m, i) =>
    i === index ? { ...m, cell: m.cell + by, cells: m.cells - by } : i === index - 1 ? { ...m, cells: m.cells + by } : m,
  );
}

/** The line as a round plays it: as written for a clean round, or with its one slip. */
export function withSlip(notes: readonly LegatoNote[], slip: Slip | null): readonly LegatoNote[] {
  if (!slip) return notes;
  if (slip.kind === 'late') return lateSlip(notes, slip.index);
  if (!legato(notes[slip.index]!)) throw new RangeError(`note ${slip.index} is already picked`);
  return notes.map((n, i) => (i === slip.index ? { ...n, technique: 'pick' } : n));
}

/** Right when the learner names the note that slipped, or says "clean" on a clean round. */
export const judgeSlip = (slip: Slip | null, answer: SlipAnswer): boolean =>
  slip === null ? answer === 'clean' : answer === slip.index;
