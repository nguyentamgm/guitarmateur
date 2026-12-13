import { describe, expect, it } from 'vitest';
import { semisAt } from './glide';
import { legatoPlan, planGlide, type PlanNote } from './legatoPlan';
import { pluckSamples } from './pluck';

const note = (cell: number, midi: number, technique: PlanNote['technique']): PlanNote => ({ cell, cells: 1, midi, technique });

describe('legatoPlan (K6.4)', () => {
  it('sounds a legato line on one string as one pick, and a hammer-on from nowhere as a new, fretted sound', () => {
    // A minor, 3 notes per string: G string 5–7–9 picked then hammered, B string 5–6–8 from nowhere.
    const line = [note(0, 60, 'pick'), note(1, 62, 'hammer'), note(2, 64, 'hammer'), note(3, 64, 'hammerFromNowhere'), note(4, 65, 'hammer'), note(5, 64, 'pull')];
    const plans = legatoPlan(line, 3);
    expect(plans.map((p) => [p.cell, p.midi, p.notes, p.fretted])).toEqual([
      [0, 60, 3, false],
      [3, 64, 3, true],
    ]);
    expect(semisAt(plans[1]!.points, 1.5)).toBe(1);
    expect(semisAt(plans[1]!.points, 2.5)).toBe(0);
  });

  it('times triplet and sixteenth cells evenly, eighths with swing', () => {
    const [plan] = legatoPlan([note(0, 60, 'pick'), note(1, 62, 'hammer')], 3);
    expect(planGlide(plan!, 60, 0, 3).find((p) => p.semis === 2)!.t).toBeCloseTo(1 / 3);
    const [swung] = legatoPlan([note(0, 60, 'pick'), note(1, 62, 'hammer')], 2);
    expect(planGlide(swung!, 60, 1, 2).find((p) => p.semis === 2)!.t).toBeCloseTo(2 / 3);
  });

  it('rings a legato line through a whole bar of trill at 40 BPM, even read a whole step sharp', () => {
    const rate = 8000;
    const peak = (from: number, to: number, s: Float32Array) => s.slice(from * rate, to * rate).reduce((m, x) => Math.max(m, Math.abs(x)), 0);
    const legato = pluckSamples({ midi: 64, sampleRate: rate, tone: 'legato' });
    const bar = 6 * 2 ** (2 / 12);
    expect(legato.length / rate).toBeGreaterThan(bar);
    expect(peak(bar - 0.5, bar, legato)).toBeGreaterThan(peak(0, 0.5, legato) * 0.02);
    // The plain pick is unchanged: short and quickly gone.
    expect(pluckSamples({ midi: 64, sampleRate: rate }).length / rate).toBeCloseTo(1.8);
  });
});
