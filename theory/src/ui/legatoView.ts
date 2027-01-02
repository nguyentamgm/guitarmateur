/** Pure helpers of the legato pages: count words under the tab, the speed-up step, stored progress. */
import { legatoPlan, planGlide, planSeconds, type Player, type PluckPlan } from '../core/audio';
import type { LegatoNote } from '../core/fretboard';
import type { UiStrings } from '../i18n';
import { legatoTempoId, type LegatoExercise } from '../legato';
import { loadTempo } from './tempos';

/** Plans by the cell they start on. */
export function plansByCell(notes: readonly LegatoNote[], perBeat: number): Map<number, PluckPlan[]> {
  const out = new Map<number, PluckPlan[]>();
  for (const plan of legatoPlan(notes, perBeat)) out.set(plan.cell, [...(out.get(plan.cell) ?? []), plan]);
  return out;
}

/** A picked note sounds as is; a legato line rings longer; a hammer from nowhere is softer. */
export function sound(player: Player, plan: PluckPlan, at: number, bpm: number, swing: number, perBeat: number) {
  const tone = plan.fretted ? 'fretted' : plan.notes > 1 ? 'legato' : 'pick';
  player.pluck(plan.midi, at, planSeconds(plan, bpm, swing, perBeat) * 0.95, planGlide(plan, bpm, swing, perBeat), plan.fretted ? 0.75 : 1, 'note', tone);
}

/** BPM added after every whole round when Speed up is on, until the level's goal. */
export const SPEED_STEP = 4;

/** The count word a cell starts on: '1', 'e', '&', 'a', 'trip', 'let' (empty between them). */
export function countWord(cell: number, perBeat: number, counts: UiStrings['legato']['counts']): string {
  const inBar = cell % (4 * perBeat);
  const beat = Math.floor(inBar / perBeat);
  const twelfths = ((inBar % perBeat) * 12) / perBeat;
  const words: Record<number, string> = { 0: String(beat + 1), 3: counts.e, 4: counts.trip, 6: counts.and, 8: counts.let, 9: counts.a };
  return words[twelfths] ?? '';
}

/** The highest level with a finished round, its best tempo and its goal; none before the first round. */
export function legatoProgress(exercise: LegatoExercise): { level: number; best: number; goal: number } | null {
  for (const level of [...exercise.levels].reverse()) {
    const { best } = loadTempo(legatoTempoId(exercise.slug, level.level), level.bpm);
    if (best > 0) return { level: level.level, best, goal: level.goalBpm };
  }
  return null;
}

