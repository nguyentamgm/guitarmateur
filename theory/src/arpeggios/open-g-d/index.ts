import { openChordArpeggio } from '../../core/fretboard';
import { CHORDS, parseNote } from '../../core/music';
import type { Arpeggio } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const g = openChordArpeggio({ root: parseNote('G'), id: 'major' })!;
const d = openChordArpeggio({ root: parseNote('D'), id: 'major' })!;

export const openGD: Arpeggio = {
  slug: 'open-g-d',
  group: 'openTriads',
  sessions: ['chord-family'],
  patterns: [
    {
      id: 'g',
      chord: g.chord,
      formula: CHORDS.major.formula,
      minFret: g.minFret,
      maxFret: g.maxFret,
      notes: g.notes,
      muted: g.muted,
      directions: ['up', 'down', 'upDown'],
      bpm: 76,
      subdivision: 1,
      beatsPerBar: 4,
    },
    {
      id: 'd',
      chord: d.chord,
      formula: CHORDS.major.formula,
      minFret: d.minFret,
      maxFret: d.maxFret,
      notes: d.notes,
      muted: d.muted,
      directions: ['up', 'down', 'upDown'],
      bpm: 76,
      subdivision: 1,
      beatsPerBar: 4,
    },
  ],
  backing: {
    in: { tonic: 'G', mode: 'major' },
    bars: [1, 5, 1, 5],
    style: 'strum',
    bpm: 76,
    keys: ['G', 'D', 'A'],
  },
  copy: { en, vi },
};
