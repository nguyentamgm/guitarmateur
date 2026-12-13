/** Pure helpers of the legato pages: count words under the tab, the speed-up step, stored progress. */
import type { UiStrings } from '../i18n';
import { legatoTempoId, type LegatoExercise } from '../legato';
import { loadTempo } from './tempos';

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

