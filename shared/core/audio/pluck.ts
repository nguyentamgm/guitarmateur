/**
 * Plucked-string synthesis (Karplus-Strong). Pure functions: no AudioContext here, so the sound
 * can be unit-tested and tuned without a browser.
 */

export const midiToFrequency = (m: number): number => 440 * Math.pow(2, (m - 69) / 12);

/** Deterministic noise (mulberry32) so the same note always renders the same samples. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Feedback per period: low strings ring longer. */
export const decayFactor = (m: number): number => (m < 52 ? 0.997 : 0.995);

export interface PluckOptions {
  readonly midi: number;
  readonly sampleRate: number;
  /** Rendered length in seconds. */
  readonly durationSec?: number;
  readonly seed?: number;
  /**
   * Smoothing of the initial noise burst (0..1). Higher = darker, rounder attack. Default 0.45
   * (0.8 muted).
   */
  readonly softness?: number;
  /**
   * Palm mute (K6.5): the hand on the bridge damps the string at once. A darker pick (more
   * smoothing) and a fast fade, so the note is a short, thick chug.
   */
  readonly muted?: boolean;
  /**
   * A legato line (K6.4): one pick carries several notes, so the string rings longer (slower
   * decay, longer buffer). `'legato'` keeps the pick's attack; `'fretted'` softens it for a note
   * the fretting hand starts alone (a hammer-on from nowhere). Default `'pick'`: the plain pluck.
   */
  readonly tone?: PluckTone;
}

export type PluckTone = 'pick' | 'legato' | 'fretted';

/**
 * Feedback per period of a legato line: it rings several times longer than a plain pluck, and its
 * buffer lasts a whole bar of trill at 40 BPM (6 s) even read faster by a hammer-on.
 */
const LEGATO_DECAY = 0.999;
const LEGATO_SECONDS = 7;

/** Seconds for a palm-muted note to fade to about a third. */
export const MUTE_FADE_SEC = 0.09;

/** Render one plucked note into a mono buffer of samples in −1…1. */
export function pluckSamples(opts: PluckOptions): Float32Array {
  const { midi, sampleRate, muted = false, tone = 'pick', seed = midi } = opts;
  const sustained = !muted && tone !== 'pick';
  const durationSec = opts.durationSec ?? (muted ? 0.6 : sustained ? LEGATO_SECONDS : 1.8);
  const softness = opts.softness ?? (muted ? 0.8 : tone === 'fretted' ? 0.75 : 0.45);
  const period = Math.max(2, Math.round(sampleRate / midiToFrequency(midi)));
  const length = Math.floor(sampleRate * durationSec);
  const out = new Float32Array(length);
  const rand = seededRandom(seed);

  // Excitation: one period of low-passed noise (the pick hitting the string).
  let prev = 0;
  for (let i = 0; i < Math.min(period, length); i++) {
    prev = prev * softness + (rand() * 2 - 1) * (1 - softness);
    out[i] = prev;
  }

  // Delay line with an averaging filter: the string's high partials fade first.
  const k = (sustained ? LEGATO_DECAY : decayFactor(midi)) * 0.5;
  for (let i = period; i < length; i++) {
    out[i] = k * (out[i - period]! + out[i - period + 1]!);
  }
  if (muted) {
    // Fade after the loop so the string model still rings at its pitch, only shorter.
    for (let i = 0; i < length; i++) out[i]! *= Math.exp(-i / (sampleRate * MUTE_FADE_SEC));
  }
  return out;
}
