import { describe, expect, it } from 'vitest';
import { BACKING_STYLES } from './backing';
import { DRUM_PIECES, drumSamples, drumsAt } from './drums';

describe('drums', () => {
  it('keeps the bar audible in every style: kick on 1, a backbeat on 2 and 4', () => {
    for (const style of BACKING_STYLES) {
      const pieces = (eighth: number) => drumsAt(style, eighth).map((h) => h.piece);
      expect(pieces(0), style).toContain('kick');
      const backbeat = style === 'comp' ? 'hat' : 'snare';
      expect(pieces(2), style).toContain(backbeat);
      expect(pieces(6), style).toContain(backbeat);
      expect(drumsAt(style, 8)).toEqual(drumsAt(style, 0));
    }
  });

  it('renders every piece as a sound that starts loud, stays in range and ends silent', () => {
    for (const piece of DRUM_PIECES) {
      const s = drumSamples(piece, 8000);
      const peak = s.reduce((m, x) => Math.max(m, Math.abs(x)), 0);
      expect(peak, piece).toBeGreaterThan(0.1);
      expect(peak, piece).toBeLessThanOrEqual(1);
      expect(Math.abs(s[s.length - 1]!), piece).toBe(0);
    }
  });
});
