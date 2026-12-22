/**
 * A small drum kit and the grooves it plays under each backing style. Pure, like pluck.ts and
 * click.ts: the kit is synthesized (no samples to download), and a groove is data per eighth of a
 * bar, laid on the clock and swung by the caller exactly like the backing chords.
 */
import { mod } from '../music';
import { EIGHTHS_PER_BAR, type BackingStyle } from './backing';
import { seededRandom } from './pluck';

export type DrumPiece = 'kick' | 'snare' | 'hat' | 'ride';
export const DRUM_PIECES: readonly DrumPiece[] = ['kick', 'snare', 'hat', 'ride'];

export interface DrumHit {
  readonly piece: DrumPiece;
  /** How hard it is hit, 0..1. */
  readonly velocity: number;
}

/**
 * Grooves, by eighth of a bar (0–7, beats on the even eighths). Every style keeps the backbeat
 * (snare on 2 and 4) and the kick on 1, so the bar is felt even with the chords turned down.
 * - strum: pop beat, kick on 1, 3 and the "and" of 3, straight hi-hat eighths.
 * - shuffle: blues shuffle, kick on 1 and 3, hi-hat eighths that the caller swings.
 * - rock: kick on 1, the "and" of 2 and 3, driving hi-hat eighths.
 * - comp: jazz swing, the ride's "ding, ding-da, ding, ding-da", a soft kick on each beat
 *   (feathered) and the hi-hat foot on 2 and 4.
 */
const GROOVES: Readonly<Record<BackingStyle, readonly (readonly DrumHit[])[]>> = (() => {
  const k = (velocity = 1): DrumHit => ({ piece: 'kick', velocity });
  const s = (velocity = 1): DrumHit => ({ piece: 'snare', velocity });
  const h = (velocity: number): DrumHit => ({ piece: 'hat', velocity });
  const r = (velocity: number): DrumHit => ({ piece: 'ride', velocity });
  /** Hi-hat eighths: firmer on the beat, lighter on the "and". */
  const hat = (e: number) => h(e % 2 === 0 ? 0.75 : 0.45);
  return {
    strum: [[k(), hat(0)], [hat(1)], [s(), hat(2)], [hat(3)], [k(0.9), hat(4)], [k(0.7), hat(5)], [s(), hat(6)], [hat(7)]],
    shuffle: [[k(), hat(0)], [hat(1)], [s(), hat(2)], [hat(3)], [k(0.9), hat(4)], [hat(5)], [s(), hat(6)], [hat(7)]],
    rock: [[k(), hat(0)], [hat(1)], [s(), hat(2)], [k(0.8), hat(3)], [k(0.95), hat(4)], [hat(5)], [s(), hat(6)], [hat(7)]],
    comp: [
      [r(0.8), k(0.35)],
      [],
      [r(0.75), k(0.3), h(0.5)],
      [r(0.5)],
      [r(0.8), k(0.35)],
      [],
      [r(0.75), k(0.3), h(0.5)],
      [r(0.5)],
    ],
  };
})();

/** What the drums play on eighth `eighth` (0–7, wraps) of a bar in `style`. */
export function drumsAt(style: BackingStyle, eighth: number): readonly DrumHit[] {
  return GROOVES[style][mod(eighth, EIGHTHS_PER_BAR)]!;
}

/** How long each piece is rendered, in seconds. */
export const DRUM_SECONDS: Readonly<Record<DrumPiece, number>> = { kick: 0.45, snare: 0.3, hat: 0.09, ride: 1 };

/** Each piece's level against the others once rendered (kick loudest, cymbals underneath). */
const PIECE_LEVEL: Readonly<Record<DrumPiece, number>> = { kick: 1, snare: 0.75, hat: 0.32, ride: 0.26 };

/** Render one drum hit into a mono buffer of samples in −1…1. */
export function drumSamples(piece: DrumPiece, sampleRate: number): Float32Array {
  const out = new Float32Array(Math.floor(sampleRate * DRUM_SECONDS[piece]));
  const rand = seededRandom(piece.length * 7919 + piece.charCodeAt(0));
  const noise = () => rand() * 2 - 1;
  let phase = 0;
  let prevNoise = 0;
  let hp = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / sampleRate;
    const n = noise();
    // First difference of white noise: tilts it bright, like a cymbal or snare wires.
    const bright = n - prevNoise;
    prevNoise = n;
    let v: number;
    switch (piece) {
      case 'kick': {
        // A sine falling fast from ~160 Hz to ~50 Hz (the beater, then the drum's boom).
        const hz = 50 + 110 * Math.exp(-t / 0.03);
        phase += (2 * Math.PI * hz) / sampleRate;
        const body = Math.sin(phase) * Math.exp(-t / 0.13);
        const beater = n * 0.35 * Math.exp(-t / 0.002);
        v = Math.tanh(1.6 * (body + beater)) / Math.tanh(1.6);
        break;
      }
      case 'snare': {
        phase += (2 * Math.PI * 185) / sampleRate;
        const shell = (Math.sin(phase) * 0.55 + Math.sin(phase * 1.78) * 0.25) * Math.exp(-t / 0.045);
        const wires = bright * 0.5 * Math.exp(-t / 0.075);
        v = shell + wires;
        break;
      }
      case 'hat': {
        // Twice-differenced noise: only the hiss above ~6 kHz, choked fast (closed hat).
        hp = bright - hp * 0.2;
        v = hp * 0.6 * Math.exp(-t / 0.018);
        break;
      }
      case 'ride': {
        // A few inharmonic partials (the bell's ping) over a long, bright wash.
        const ping = (Math.sin(2 * Math.PI * 3150 * t) + 0.7 * Math.sin(2 * Math.PI * 4720 * t) + 0.5 * Math.sin(2 * Math.PI * 6210 * t)) / 2.2;
        v = ping * 0.5 * Math.exp(-t / 0.25) + bright * 0.35 * Math.exp(-t / 0.4) + bright * 0.4 * Math.exp(-t / 0.01);
        break;
      }
    }
    out[i] = v;
  }
  // Peak-normalize, then set the piece's level, and fade the last 5 ms so the buffer never clicks off.
  let peak = 0;
  for (const x of out) peak = Math.max(peak, Math.abs(x));
  const scale = peak > 0 ? PIECE_LEVEL[piece] / peak : 0;
  const fade = Math.max(1, Math.floor(sampleRate * 0.005));
  for (let i = 0; i < out.length; i++) {
    const tail = Math.min(1, (out.length - 1 - i) / fade);
    out[i] = out[i]! * scale * tail;
  }
  return out;
}
