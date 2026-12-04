import { octaveArpeggio, pentatonicBoxContext, type ArpeggioShape } from '../../core/fretboard';
import { CHORDS, parseNote, type ChordId } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

function seventhPattern(
  id: string,
  root: string,
  chordId: Extract<ChordId, 'maj7' | 'm7'>,
  shape: Exclude<ArpeggioShape, 'C'>,
  withBox1 = false,
): ArpeggioPattern {
  const tonic = parseNote(root);
  const voicing = octaveArpeggio({ root: tonic, id: chordId }, { octaves: 2, shape })!;
  const box1 = withBox1 ? pentatonicBoxContext(tonic, 'minorPentatonic') : null;
  const minFret = box1 ? box1.minFret : voicing.minFret;
  const maxFret = box1 ? box1.maxFret : voicing.maxFret;
  return {
    id,
    chord: voicing.chord,
    formula: CHORDS[chordId].formula,
    minFret,
    maxFret,
    box: { minFret, maxFret },
    notes: voicing.notes,
    scaleContext: box1?.notes,
    muted: voicing.muted,
    directions: ['up', 'down', 'upDown'],
    bpm: 76,
    subdivision: 2,
    beatsPerBar: 4,
  };
}

export const maj7AndM7Arpeggios: Arpeggio = {
  slug: 'maj7-and-m7-arpeggios',
  group: 'neckAndSevenths',
  sessions: ['chord-tones-in-the-box', 'guide-tones'],
  patterns: [
    seventhPattern('cmaj7-e', 'C', 'maj7', 'E'),
    seventhPattern('cm7-e', 'C', 'm7', 'E'),
    seventhPattern('am7-e', 'A', 'm7', 'E', true),
    seventhPattern('cmaj7-a', 'C', 'maj7', 'A'),
    seventhPattern('dm7-a', 'D', 'm7', 'A'),
  ],
  backing: {
    in: { tonic: 'C', mode: 'major' },
    bars: [
      { root: '2', id: 'm7' },
      { root: '5', id: 'dom7' },
      { root: '1', id: 'maj7' },
      { root: '1', id: 'maj7' },
    ],
    style: 'comp',
    bpm: 84,
    keys: ['C', 'G', 'F'],
  },
  copy: { en, vi },
};
