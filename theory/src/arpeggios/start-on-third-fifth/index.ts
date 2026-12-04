import { chordTonesInWindow, pentatonicBoxContext } from '../../core/fretboard';
import { CHORDS, parseNote, type ChordId } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

function positionPattern(
  id: string,
  root: string,
  chordId: Extract<ChordId, 'major' | 'minor'>,
  scale: 'majorPentatonic' | 'minorPentatonic',
  boxIndex: number,
): ArpeggioPattern {
  const tonic = parseNote(root);
  const box = pentatonicBoxContext(tonic, scale, boxIndex);
  const chord = { root: tonic, id: chordId } as const;
  return {
    id,
    chord,
    formula: CHORDS[chordId].formula,
    minFret: box.minFret,
    maxFret: box.maxFret,
    box: { minFret: box.minFret, maxFret: box.maxFret },
    notes: chordTonesInWindow(chord, box.minFret, box.maxFret),
    scaleContext: box.notes,
    directions: ['up', 'down', 'upDown'],
    starts: ['1', '3', '5'],
    bpm: 76,
    subdivision: 2,
    beatsPerBar: 4,
  };
}

export const startOnThirdFifth: Arpeggio = {
  slug: 'start-on-third-fifth',
  group: 'soloing',
  sessions: ['chord-tones-in-the-box'],
  patterns: [
    positionPattern('g-e', 'G', 'major', 'majorPentatonic', 1),
    positionPattern('am-box1', 'A', 'minor', 'minorPentatonic', 0),
    positionPattern('c-e', 'C', 'major', 'majorPentatonic', 1),
  ],
  backing: {
    in: { tonic: 'G', mode: 'major' },
    bars: [1, 5, 6, 4],
    style: 'strum',
    bpm: 84,
    keys: ['G', 'C', 'Am'],
  },
  copy: { en, vi },
};
