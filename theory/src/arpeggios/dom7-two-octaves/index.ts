import { octaveArpeggio, type ArpeggioShape } from '../../core/fretboard';
import { CHORDS, parseNote } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

function dom7TwoOctavePattern(
  id: string,
  root: string,
  shape: Exclude<ArpeggioShape, 'C'>,
  minFret?: number,
): ArpeggioPattern {
  const voicing = octaveArpeggio(
    { root: parseNote(root), id: 'dom7' },
    { octaves: 2, shape, minFret },
  )!;
  return {
    id,
    chord: voicing.chord,
    formula: CHORDS.dom7.formula,
    minFret: voicing.minFret,
    maxFret: voicing.maxFret,
    box: { minFret: voicing.minFret, maxFret: voicing.maxFret },
    notes: voicing.notes,
    muted: voicing.muted,
    directions: ['up', 'down', 'upDown'],
    feels: ['straight', 'shuffle'],
    bpm: 76,
    subdivision: 2,
    beatsPerBar: 4,
  };
}

export const dom7TwoOctaves: Arpeggio = {
  slug: 'dom7-two-octaves',
  group: 'neckAndSevenths',
  sessions: ['shuffle-and-twelve-bar'],
  patterns: [
    dom7TwoOctavePattern('a7-e', 'A', 'E'),
    dom7TwoOctavePattern('d7-a', 'D', 'A'),
    dom7TwoOctavePattern('g7-e', 'G', 'E'),
    dom7TwoOctavePattern('a7-a', 'A', 'A', 12),
  ],
  backing: {
    in: { tonic: 'A', mode: 'major' },
    bars: [
      { root: '1', id: 'dom7' },
      { root: '4', id: 'dom7' },
      { root: '5', id: 'dom7' },
      { root: '1', id: 'dom7' },
    ],
    style: 'shuffle',
    bpm: 84,
    keys: ['A', 'G', 'D'],
  },
  copy: { en, vi },
};
