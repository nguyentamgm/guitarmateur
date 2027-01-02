import { describe, expect, it } from 'vitest';
import { parseNote } from '../core/music';
import { pentatonicBoxGroupings } from './index';
import { judgeEcho } from './echo';
import { slipWindow, windowNotes } from './slip';

describe('echo the line', () => {
  it('takes the notes of a slip window in order, and a wrong or early tap is wrong', () => {
    const ex = pentatonicBoxGroupings;
    const level = ex.levels[0]!;
    const phrase = ex.phrase({ tonic: parseNote(ex.keys[0]!), level: 1, direction: level.directions?.[0] ?? 'up', seed: 0 });
    const window = slipWindow(phrase, level, 0)!;
    const expected = windowNotes(phrase, window);
    expect(expected.length).toBeGreaterThan(2);
    expect(expected.every((i) => phrase.notes[i]!.cell >= window.from && phrase.notes[i]!.cell < window.to)).toBe(true);

    expect(expected.map((tapped, done) => judgeEcho(expected, done, tapped))).toEqual([...expected.slice(1).map(() => 'next'), 'done']);
    // The second note first, a note from outside the window, or one too many.
    expect(judgeEcho(expected, 0, expected[1]!)).toBe('wrong');
    expect(judgeEcho(expected, 0, expected[0]! - 1)).toBe('wrong');
    expect(judgeEcho(expected, expected.length, expected[0]!)).toBe('wrong');
  });
});
