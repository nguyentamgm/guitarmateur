import { openChordArpeggio } from '../../core/fretboard';
import { CHORDS, parseNote } from '../../core/music';
import type { Arpeggio } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const am = openChordArpeggio({ root: parseNote('A'), id: 'minor' })!;
const c = openChordArpeggio({ root: parseNote('C'), id: 'major' })!;

export const openAmC: Arpeggio = {
  slug: 'open-am-c',
  group: 'openTriads',
  sessions: ['beat-and-bar', 'minor-keys'],
  patterns: [
    {
      id: 'am',
      chord: am.chord,
      formula: CHORDS.minor.formula,
      minFret: am.minFret,
      maxFret: am.maxFret,
      notes: am.notes,
      muted: am.muted,
      directions: ['up', 'down', 'upDown'],
      bpm: 76,
      subdivision: 1,
      beatsPerBar: 4,
    },
    {
      id: 'c',
      chord: c.chord,
      formula: CHORDS.major.formula,
      minFret: c.minFret,
      maxFret: c.maxFret,
      notes: c.notes,
      muted: c.muted,
      directions: ['up', 'down', 'upDown'],
      bpm: 76,
      subdivision: 1,
      beatsPerBar: 4,
    },
  ],
  backing: {
    in: { tonic: 'A', mode: 'minor' },
    bars: [1, 3, 7, 1],
    style: 'strum',
    bpm: 76,
    keys: ['A', 'E'],
  },
  copy: { en, vi },
};
