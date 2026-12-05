import { octaveArpeggio } from '../../core/fretboard';
import { CHORDS, parseNote } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

function majorEPattern(id: string, root: string): ArpeggioPattern {
  const voicing = octaveArpeggio({ root: parseNote(root), id: 'major' }, { octaves: 2, shape: 'E' })!;
  return {
    id,
    chord: voicing.chord,
    formula: CHORDS.major.formula,
    minFret: voicing.minFret,
    maxFret: voicing.maxFret,
    box: { minFret: voicing.minFret, maxFret: voicing.maxFret },
    notes: voicing.notes,
    muted: voicing.muted,
    directions: ['up', 'down', 'upDown'],
    bpm: 76,
    subdivision: 1,
    beatsPerBar: 4,
  };
}

export const twoOctaveMajorE: Arpeggio = {
  slug: 'two-octave-major-e',
  group: 'neckAndSevenths',
  sessions: ['octave-shapes'],
  patterns: [
    majorEPattern('g', 'G'),
    majorEPattern('a', 'A'),
    majorEPattern('c', 'C'),
  ],
  backing: {
    in: { tonic: 'G', mode: 'major' },
    bars: [1, 4, 5, 1],
    style: 'strum',
    bpm: 80,
    keys: ['G', 'A', 'C'],
  },
  copy: { en, vi },
};
