/**
 * Plays a window of a legato line (`slipWindow`) at the window's start tempo, for Spot the slip and
 * Echo the line. One or several versions of the notes play one after the other with a beat between.
 */
import { useMemo } from 'react';
import type { LegatoNote } from '../core/fretboard';
import { cellSeconds, swingDelay } from '../core/rhythm';
import type { SlipWindow } from '../legato';
import { useTheory } from './context';
import { plansByCell, sound } from './legatoView';
import { useClock } from './useClock';

/**
 * `loop` repeats the window until stopped; without it the window plays once and the clock stops.
 * `version` is the index of the version sounding, or null between them and when stopped.
 */
export function useWindowPlayer(versions: readonly (readonly LegatoNote[])[], w: SlipWindow, perBeat: number, swing: number, loop = true) {
  const { player } = useTheory();
  const plans = useMemo(() => versions.map((v) => plansByCell(v, perBeat)), [versions, perBeat]);
  const length = w.to - w.from;
  const pass = length + perBeat;
  const barCells = 4 * perBeat;
  const clock = useClock(
    versions.length * pass - perBeat,
    cellSeconds(w.bpm, perBeat),
    (i, delay) => {
      const v = Math.floor(i / pass);
      const local = i - v * pass;
      if (local % perBeat === 0) player.click(local < length && (w.from + local) % barCells === 0, delay);
      if (local >= length) return;
      const at = swing ? delay + swingDelay(w.from + local, swing, w.bpm) : delay;
      for (const plan of plans[v]?.get(w.from + local) ?? []) sound(player, plan, at, w.bpm, swing, perBeat);
    },
    loop,
  );
  const now = clock.current;
  const version = now === null || now % pass >= length ? null : Math.floor(now / pass);
  return { clock, version };
}
