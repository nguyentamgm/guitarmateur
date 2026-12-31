/**
 * The backing player is shared with the practice app (shared/ui/useBacking.ts); Theory's hooks play
 * it on Theory's player, with the signatures the scenes use.
 */
import { useCallback } from 'react';
import type { BackingStyle } from '../core/audio';
import type { Chord } from '../core/music';
import {
  STRUM_LOOP_BPM,
  useBacking as useSharedBacking,
  useStrumLoop as useSharedStrumLoop,
  type Backing,
  type BackingStep,
} from '@shared/ui/useBacking';
import { useTheory } from './context';
import { useReportPlaying } from './playing';
import { useSessionStrumSpeed } from './sessions/sessionSettingsContext';
import { BACKING_STRUM_SPREADS } from './sessions/strumSpeed';

export { STRUM_LOOP_BPM, type Backing, type BackingStep };

export function useBacking(
  bars: readonly { readonly chord: Chord; readonly midis?: readonly number[] }[],
  style: BackingStyle,
  bpm: number,
  onEighth?: (step: BackingStep) => void,
  loop = true,
  strumSpread?: number,
): Backing {
  const { player } = useTheory();
  const backing = useSharedBacking(player, bars, style, bpm, onEighth, loop, strumSpread);
  const { toggle } = backing;
  const switchPlayback = useCallback(() => {
    player.cancel();
    toggle();
  }, [player, toggle]);
  useReportPlaying(backing.playing);
  return { ...backing, toggle: switchPlayback };
}

export function useStrumLoop(views: readonly { readonly chord: Chord; readonly notes: readonly { readonly midi: number }[] }[], bpm: number): Backing {
  const { player } = useTheory();
  const speed = useSessionStrumSpeed();
  const backing = useSharedStrumLoop(player, views, bpm, BACKING_STRUM_SPREADS[speed]);
  useReportPlaying(backing.playing);
  return backing;
}
