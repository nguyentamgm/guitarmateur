import { octaveArpeggio, type ArpeggioShape } from '../../core/fretboard';
import { CHORDS, parseNote, type ChordId } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

function stringFivePattern(
  id: string,
  root: string,
  chordId: Extract<ChordId, 'major' | 'minor'>,
  shape: Exclude<ArpeggioShape, 'E'>,
): ArpeggioPattern {
  const voicing = octaveArpeggio(
    { root: parseNote(root), id: chordId },
    { octaves: 2, shape },
  )!;
  return {
    id,
    chord: voicing.chord,
    formula: CHORDS[chordId].formula,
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

export const twoOctaveTriadsAC: Arpeggio = {
  slug: 'two-octave-triads-a-c',
  group: 'neckAndSevenths',
  sessions: ['five-boxes-and-sequences'],
  patterns: [
    stringFivePattern('c-a', 'C', 'major', 'A'),
    stringFivePattern('d-c', 'D', 'major', 'C'),
    stringFivePattern('dm-a', 'D', 'minor', 'A'),
    stringFivePattern('am-c', 'A', 'minor', 'C'),
  ],
  backing: {
    in: { tonic: 'C', mode: 'major' },
    bars: [1, 4, 5, 1],
    style: 'strum',
    bpm: 80,
    keys: ['C', 'D', 'Am', 'Dm'],
  },
  copy: { en, vi },
};
