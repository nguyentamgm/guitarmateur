import { STRINGS, singleStringArpeggio, type StringNumber } from '../../core/fretboard';
import { CHORDS, parseNote, type ChordId } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

function singleStringPattern(
  id: string,
  root: string,
  chordId: ChordId,
  string: StringNumber,
  minFret: number,
): ArpeggioPattern {
  const voicing = singleStringArpeggio({ root: parseNote(root), id: chordId }, string, {
    minFret,
    maxFret: minFret + 12,
  });
  return {
    id,
    chord: voicing.chord,
    formula: CHORDS[chordId].formula,
    minFret: voicing.minFret,
    maxFret: voicing.maxFret,
    notes: voicing.notes,
    muted: STRINGS.filter((s) => s !== string),
    directions: ['up', 'down', 'upDown'],
    bpm: 76,
    subdivision: 1,
    beatsPerBar: 4,
  };
}

export const singleStringTriads: Arpeggio = {
  slug: 'single-string-triads',
  group: 'neckAndSevenths',
  sessions: ['octave-shapes'],
  patterns: [
    singleStringPattern('e1', 'E', 'major', 1, 0),
    singleStringPattern('em1', 'E', 'minor', 1, 0),
    singleStringPattern('c2', 'C', 'major', 2, 1),
    singleStringPattern('cm2', 'C', 'minor', 2, 1),
  ],
  backing: {
    in: { tonic: 'C', mode: 'major' },
    bars: [1, 4, 5, 1],
    style: 'strum',
    bpm: 80,
    keys: ['C', 'G', 'A'],
  },
  copy: { en, vi },
};
