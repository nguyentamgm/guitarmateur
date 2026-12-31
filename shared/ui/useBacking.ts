import { useMemo } from 'react';
import {
  EIGHTHS_PER_BAR,
  STYLE_SWINGS,
  backingAt,
  strumNoteEighths,
  type BackingStyle,
  type Player,
} from '../core/audio';
import type { Chord } from '../core/music';
import { beatSeconds, strumDelays, swingDelay, swingOnset } from '../core/rhythm';
import { useClock, type Clock } from './useClock';

export interface Backing extends Clock {
  /** Bar being heard, or null when stopped. */
  readonly bar: number | null;
}

/** One eighth of a backing, as handed to `onEighth`. */
export interface BackingStep {
  /** Index over the whole form: bar × 8 + eighth. */
  readonly step: number;
  readonly bar: number;
  readonly eighth: number;
  /** Seconds from now to the eighth's straight place: what `useClock` gives. */
  readonly delay: number;
  /** Seconds from now to where the eighth sounds, swung when the style swings. */
  readonly at: number;
  /** How long `eighths` eighths last from this one, in seconds, swung when the style swings. */
  seconds(eighths: number): number;
}

/** Sounding part of a note's length: a little short, so repeated notes do not run together. */
const RING = 0.85;

/**
 * A backing track over one chord per bar, played on `player` (each app passes its own), in a style from core/audio, swung when the style swings
 * (K1.5). `onEighth` runs on every eighth with the same timing, so a melody over the backing stays
 * in time with it and swings with it. With `loop` false it plays the form once and stops. A bar's
 * `midis` (low to high) can supply a voicing for strum, comp or rock.
 */
export function useBacking(
  player: Player,
  bars: readonly { readonly chord: Chord; readonly midis?: readonly number[] }[],
  style: BackingStyle,
  bpm: number,
  onEighth?: (step: BackingStep) => void,
  loop = true,
  strumSpread?: number,
  channel: 'backing' | 'note' = 'backing',
): Backing {
  const swing = STYLE_SWINGS[style] ? 1 : 0;
  const clock = useClock(bars.length * EIGHTHS_PER_BAR, beatSeconds(bpm) / 2, (step, delay) => {
    const bar = Math.floor(step / EIGHTHS_PER_BAR);
    const eighth = step % EIGHTHS_PER_BAR;
    const at = delay + swingDelay(eighth, swing, bpm);
    const seconds = (n: number) => (swingOnset(eighth + n, swing) - swingOnset(eighth, swing)) * beatSeconds(bpm);
    const { chord, midis } = bars[bar]!;
    const fullCount = midis?.length ?? 4;
    const chordScale =
      channel === 'backing' && (style === 'strum' || style === 'comp')
        ? 1 / Math.sqrt(Math.max(1, fullCount / 2))
        : 1;
    for (const hit of backingAt(chord, style, eighth, midis)) {
      const hitVel = (hit.velocity ?? 1) * chordScale;
      const length = seconds(hit.eighths) * RING;
      if (hit.muted) {
        for (const m of hit.midis) player.mute(m, at, hitVel, channel);
      } else if (
        hit.stroke ||
        (style === 'comp' && strumSpread !== undefined && hit.midis.length > 1)
      ) {
        const strokes = strumDelays(hit.midis, hit.stroke ?? 'down', strumSpread);
        strokes.forEach((s, idx) => {
          const taper = hit.stroke === 'down' && idx > 0 ? 0.82 : 1;
          let noteLen: number;
          if (style === 'strum') {
            const ringE = strumNoteEighths(chord, eighth, s.item, midis);
            const gap = eighth + ringE >= EIGHTHS_PER_BAR ? 0.025 : 0.01;
            noteLen = Math.max(0.05, seconds(ringE) - s.delay - gap);
          } else {
            noteLen = Math.max(0.05, length - s.delay);
          }
          player.pluck(s.item, at + s.delay, noteLen, undefined, hitVel * taper, channel);
        });
      } else {
        for (const m of hit.midis) player.pluck(m, at, length, undefined, hitVel, channel);
      }
    }
    onEighth?.({ step, bar, eighth, delay, at, seconds });
  }, loop);
  const bar = clock.current === null ? null : Math.floor(clock.current / EIGHTHS_PER_BAR);
  return { ...clock, bar };
}

/** Tempo a chord loop starts at: a relaxed pop strum. */
export const STRUM_LOOP_BPM = 92;

/**
 * A standalone loop of chord shapes, one bar each, strummed D . D U . U D U as drawn on the neck.
 * Plays on `'note'` at full chord level because no lead line sits above it. `bar` is the chord heard.
 */
export function useStrumLoop(
  player: Player,
  views: readonly { readonly chord: Chord; readonly notes: readonly { readonly midi: number }[] }[],
  bpm: number,
  strumSpread?: number,
): Backing {
  const bars = useMemo(() => views.map((v) => ({ chord: v.chord, midis: v.notes.map((n) => n.midi) })), [views]);
  return useBacking(player, bars, 'strum', bpm, undefined, true, strumSpread, 'note');
}
