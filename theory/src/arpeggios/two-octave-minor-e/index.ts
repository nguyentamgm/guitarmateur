import { octaveArpeggio, pentatonicBoxContext } from '../../core/fretboard';
import { CHORDS, parseNote } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

function minorEPattern(id: string, root: string): ArpeggioPattern {
  const tonic = parseNote(root);
  const voicing = octaveArpeggio({ root: tonic, id: 'minor' }, { octaves: 2, shape: 'E' })!;
  const box1 = pentatonicBoxContext(tonic, 'minorPentatonic');
  return {
    id,
    chord: voicing.chord,
    formula: CHORDS.minor.formula,
    minFret: box1.minFret,
    maxFret: box1.maxFret,
    box: { minFret: box1.minFret, maxFret: box1.maxFret },
    notes: voicing.notes,
    scaleContext: box1.notes,
    muted: voicing.muted,
    directions: ['up', 'down', 'upDown'],
    bpm: 76,
    subdivision: 1,
    beatsPerBar: 4,
  };
}

export const twoOctaveMinorE: Arpeggio = {
  slug: 'two-octave-minor-e',
  group: 'neckAndSevenths',
  sessions: ['minor-pentatonic-box'],
  patterns: [
    minorEPattern('am', 'A'),
    minorEPattern('em', 'E'),
    minorEPattern('gm', 'G'),
  ],
  backing: {
    in: { tonic: 'A', mode: 'minor' },
    bars: [1, 4, 5, 1],
    style: 'rock',
    fullChords: true,
    bpm: 84,
    keys: ['A', 'E', 'G'],
  },
  copy: { en, vi },
};
