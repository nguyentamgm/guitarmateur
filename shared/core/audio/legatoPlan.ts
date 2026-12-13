/**
 * A line of notes with techniques, turned into what the player sounds (K6.3, K6.4): each pick is
 * one plucked sound, and every note played by the fretting hand alone after it (hammer-on,
 * pull-off, slide, bend release) is a pitch movement of that same sound, never a new pick. A
 * hammer-on from nowhere starts a new sound without the pick: the fretting hand taps the string.
 * Pure data, timed in cells of a beat split into `perBeat`, so the same plan serves eighths,
 * triplets and sixteenths.
 */
import { swingOnset } from '../rhythm';
import { semisAt, type Glide, type PitchPoint } from './glide';

export type PlanTechnique = 'pick' | 'hammer' | 'pull' | 'slide' | 'hammerFromNowhere' | 'bend' | 'release';

export interface PlanNote {
  /** Cell the note starts on. */
  readonly cell: number;
  /** Cells it lasts. */
  readonly cells: number;
  readonly midi: number;
  readonly technique: PlanTechnique;
  /** Semitones of a bend (and of the release after it); default 2. */
  readonly bend?: number;
  /** Shake the note over its second half. */
  readonly vibrato?: boolean;
}

export interface PluckPlan {
  /** Cell the sound starts on. */
  readonly cell: number;
  readonly midi: number;
  /** Cells until the sound stops. */
  readonly cells: number;
  /** Pitch movement in cells (not seconds) and semitones from the first note. */
  readonly points: readonly PitchPoint[];
  /** Started by the fretting hand alone (a hammer-on from nowhere), not by the pick. */
  readonly fretted: boolean;
  /** Notes the sound carries: 1 for a lone note, more for a legato line. */
  readonly notes: number;
}

/** True for techniques that sound without a new attack: they carry on the previous note's sound. */
export const isLegato = (t: PlanTechnique): boolean => t === 'hammer' || t === 'pull' || t === 'slide' || t === 'release';

/** A bend takes a quarter of a beat to rise or fall; a slide a fifth of a beat, ending on its note. */
const BEND_BEATS = 0.25;
const SLIDE_BEATS = 0.2;
/** Vibrato: four wobbles a beat (about 5–6 a second at a blues tempo), ±0.35 semitone, eight points each. */
const WOBBLES_PER_BEAT = 4;
const POINTS_PER_WOBBLE = 8;
const VIBRATO_DEPTH = 0.35;

type Draft = { cell: number; midi: number; cells: number; points: PitchPoint[]; fretted: boolean; notes: number };

/** Group a line into sounds: each legato note becomes a pitch movement of the sound before it. */
export function legatoPlan(notes: readonly PlanNote[], perBeat = 2): PluckPlan[] {
  const plans: Draft[] = [];
  /** Where the latest note of the current sound starts, in cells from its pick. */
  let lastAt = 0;
  for (const n of notes) {
    const last = plans.at(-1);
    if (!isLegato(n.technique) || !last) {
      const points: PitchPoint[] = [{ t: 0, semis: 0, ramp: 'step' }];
      if (n.technique === 'bend') points.push({ t: BEND_BEATS * perBeat, semis: n.bend ?? 2, ramp: 'linear' });
      plans.push({ cell: n.cell, midi: n.midi, cells: n.cells, points, fretted: n.technique === 'hammerFromNowhere', notes: 1 });
      lastAt = 0;
    } else {
      const at = n.cell - last.cell;
      const semis = n.midi - last.midi;
      if (n.technique === 'release') {
        const bend = n.bend ?? 2;
        last.points.push({ t: at, semis: semis + bend, ramp: 'step' }, { t: at + BEND_BEATS * perBeat, semis, ramp: 'linear' });
      } else if (n.technique === 'slide') {
        // Leave the previous note late enough to be heard, and arrive on time.
        const from = at - Math.min(SLIDE_BEATS * perBeat, (at - lastAt) * 0.8);
        last.points.push({ t: from, semis: semisAt(last.points, from), ramp: 'step' }, { t: at, semis, ramp: 'linear' });
      } else {
        last.points.push({ t: at, semis, ramp: 'step' });
      }
      last.cells = at + n.cells;
      last.notes += 1;
      lastAt = at;
    }
    if (n.vibrato) {
      // Over the second half of the note. Hold the pitch until the wobble starts: a linear point
      // would otherwise ramp to it.
      const p = plans.at(-1)!;
      const end = n.cell - p.cell + n.cells;
      const base = semisAt(p.points, end);
      const from = end - n.cells / 2;
      const perCell = (WOBBLES_PER_BEAT * POINTS_PER_WOBBLE) / perBeat;
      const steps = Math.round((n.cells / 2) * perCell);
      p.points.push({ t: from, semis: base, ramp: 'step' });
      for (let i = 1; i <= steps; i++) {
        p.points.push({ t: from + i / perCell, semis: base + VIBRATO_DEPTH * Math.sin((2 * Math.PI * i) / POINTS_PER_WOBBLE), ramp: 'linear' });
      }
    }
  }
  return plans;
}

/** Beats from the start of the line to `cell`: eighths swing (long–short), other splits are even. */
function beatsAt(cell: number, swing: number, perBeat: number): number {
  if (perBeat !== 2) return cell / perBeat;
  const whole = Math.floor(cell);
  const frac = cell - whole;
  const a = swingOnset(whole, swing);
  const b = swingOnset(whole + 1, swing);
  return a + (b - a) * frac;
}

/** Turn a plan's cells into seconds at a tempo and swing, ready for the player. */
export function planGlide(plan: PluckPlan, bpm: number, swing: number, perBeat = 2): Glide {
  const beat = 60 / bpm;
  const start = beatsAt(plan.cell, swing, perBeat);
  return plan.points.map((p) => ({ ...p, t: (beatsAt(plan.cell + p.t, swing, perBeat) - start) * beat }));
}

/** Seconds a plan's sound lasts. */
export const planSeconds = (plan: PluckPlan, bpm: number, swing: number, perBeat = 2): number =>
  (beatsAt(plan.cell + plan.cells, swing, perBeat) - beatsAt(plan.cell, swing, perBeat)) * (60 / bpm);
