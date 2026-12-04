import { octaveArpeggio } from '../../core/fretboard';
import { CHORDS, parseNote, type ChordId } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

function dom7Pattern(
  id: string,
  root: string,
  chordId: Extract<ChordId, 'dom7' | 'major'> = 'dom7',
): ArpeggioPattern {
  const voicing = octaveArpeggio({ root: parseNote(root), id: chordId }, { octaves: 1, shape: 'E' })!;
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
    feels: ['straight', 'shuffle'],
    bpm: 76,
    subdivision: 2,
    beatsPerBar: 4,
  };
}

export const dom7OneOctave: Arpeggio = {
  slug: 'dom7-one-octave',
  group: 'neckAndSevenths',
  sessions: ['seventh-chords', 'shuffle-and-twelve-bar'],
  patterns: [
    dom7Pattern('a7', 'A', 'dom7'),
    dom7Pattern('a', 'A', 'major'),
    dom7Pattern('e7', 'E', 'dom7'),
    dom7Pattern('g7', 'G', 'dom7'),
    dom7Pattern('d7', 'D', 'dom7'),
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
    keys: ['A', 'E', 'G', 'D'],
  },
  copy: { en, vi },
};
