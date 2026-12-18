import { describe, expect, it } from 'vitest';
import { isLegato, legatoPlan, planGlide, type PluckPlan } from '../core/audio';
import { legatoFaults } from '../core/fretboard';
import { parseNote } from '../core/music';
import { hammerOnFromNowhere, LEGATO, pentatonicBoxGroupings, type LegatoExercise, type LegatoLevelId } from './index';
import { judgeSlip, LATE_BY, slipCandidates, slipQuestion, slipWindow, withSlip, type Slip } from './slip';

/** A small seeded LCG, so a run of rounds is the same every time. */
const lcg = (seed: number) => () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32;

function round(ex: LegatoExercise, level: LegatoLevelId) {
  const l = ex.levels[level - 1]!;
  const phrase = ex.phrase({ tonic: parseNote(ex.keys[0]!), level, direction: l.directions?.[0] ?? 'up', seed: 0 });
  const window = slipWindow(phrase, l, 0)!;
  return { level: l, phrase, window, candidates: slipCandidates(phrase, window) };
}

/** The seconds, from the start of its sound, at which each glide point of `plan` lands. */
const pointSeconds = (plan: PluckPlan, bpm: number, swing: number, perBeat: number) => planGlide(plan, bpm, swing, perBeat).map((p) => p.t);

describe('spot the slip', () => {
  it('plays two beats (a bar of eighths) at the level start tempo, from a note that starts its own sound', () => {
    for (const [ex, level, beats] of [
      [hammerOnFromNowhere, 1, 2],
      [pentatonicBoxGroupings, 1, 4],
    ] as const) {
      const { level: l, phrase, window } = round(ex, level);
      expect(window.to - window.from, ex.slug).toBe(beats * phrase.perBeat);
      expect(window.from % phrase.perBeat, ex.slug).toBe(0);
      expect(window.bpm, ex.slug).toBe(l.bpm);
      expect(window.seconds, ex.slug).toBeCloseTo((beats * 60) / l.bpm);
      const first = phrase.notes.find((n) => n.cell >= window.from)!;
      expect(isLegato(first.technique), ex.slug).toBe(false);
    }
  });

  it('finds a window that can slip at every level of every exercise, and only offers legato notes inside it', () => {
    for (const ex of LEGATO) {
      for (const { level } of ex.levels) {
        const { phrase, window, candidates } = round(ex, level);
        expect(window, `${ex.slug} level ${level}`).toBeDefined();
        expect(candidates.length, `${ex.slug} level ${level}`).toBeGreaterThan(0);
        for (const i of candidates) {
          const n = phrase.notes[i]!;
          expect(isLegato(n.technique), `${ex.slug} level ${level}: note ${i}`).toBe(true);
          expect(n.cell >= window.from && n.cell < window.to && phrase.notes[i - 1]!.cell >= window.from).toBe(true);
        }
      }
    }
  });

  it('an extra pick becomes a new pluck on exactly that note, and only that note is the right answer', () => {
    const { phrase, candidates } = round(hammerOnFromNowhere, 1);
    const slip: Slip = { kind: 'extraPick', index: candidates[0]! };
    const slipped = withSlip(phrase.notes, slip);
    expect(legatoFaults(slipped)).toEqual([]);
    expect(slipped.filter((n, i) => n !== phrase.notes[i])).toEqual([{ ...phrase.notes[slip.index]!, technique: 'pick' }]);
    const clean = legatoPlan(phrase.notes, phrase.perBeat);
    const heard = legatoPlan(slipped, phrase.perBeat);
    expect(heard).toHaveLength(clean.length + 1);
    expect(heard.find((p) => p.cell === phrase.notes[slip.index]!.cell && !p.fretted)).toBeDefined();
    expect(judgeSlip(slip, slip.index)).toBe(true);
    expect(judgeSlip(slip, slip.index - 1)).toBe(false);
    expect(judgeSlip(slip, 'clean')).toBe(false);
  });

  it('a late note arrives a third of a cell late in a swung line, and the next note keeps its place', () => {
    const { level, phrase, candidates } = round(pentatonicBoxGroupings, 1);
    const index = candidates[0]!;
    const slipped = withSlip(phrase.notes, { kind: 'late', index });
    expect(legatoFaults(slipped)).toEqual([]);
    expect(slipped[index]!.cell).toBeCloseTo(phrase.notes[index]!.cell + LATE_BY);
    expect(slipped.filter((n, i) => n !== phrase.notes[i]).length).toBe(2);
    expect(slipped.slice(index + 1)).toEqual(phrase.notes.slice(index + 1));

    // The same sounds, one glide point later: after the clean point, before the next note's.
    const swing = 1;
    const clean = legatoPlan(phrase.notes, phrase.perBeat);
    const heard = legatoPlan(slipped, phrase.perBeat);
    expect(heard.map((p) => p.cell)).toEqual(clean.map((p) => p.cell));
    const at = heard.findIndex((p) => p.cell <= phrase.notes[index]!.cell && phrase.notes[index]!.cell < p.cell + p.cells);
    const [was, now] = [pointSeconds(clean[at]!, level.bpm, swing, phrase.perBeat), pointSeconds(heard[at]!, level.bpm, swing, phrase.perBeat)];
    const moved = now.findIndex((t, k) => t !== was[k]);
    expect(now[moved]!).toBeGreaterThan(was[moved]!);
    expect(now.filter((t, k) => t !== was[k])).toHaveLength(1);
    if (was[moved + 1] !== undefined) expect(now[moved]!).toBeLessThan(was[moved + 1]!);
  });

  it('mixes in clean rounds, never two in a row, and judges the same rounds the same way every time', () => {
    const { phrase, window } = round(hammerOnFromNowhere, 1);
    const play = (seed: number) => {
      const rng = lcg(seed);
      const rounds: (Slip | null)[] = [];
      for (let i = 0; i < 40; i++) rounds.push(slipQuestion(phrase, window, rng, i === 0 ? undefined : rounds[i - 1]));
      return rounds;
    };
    const rounds = play(7);
    expect(play(7)).toEqual(rounds);
    expect(rounds.filter((r) => r === null).length).toBeGreaterThan(0);
    rounds.forEach((r, i) => {
      if (i > 0) expect(r === null && rounds[i - 1] === null, `round ${i}`).toBe(false);
      if (r !== null) return;
      expect(withSlip(phrase.notes, r)).toBe(phrase.notes);
      expect(judgeSlip(r, 'clean')).toBe(true);
      expect(judgeSlip(r, slipCandidates(phrase, window)[0]!)).toBe(false);
    });
  });
});
