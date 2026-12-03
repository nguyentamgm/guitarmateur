import { openChordArpeggio } from '../../core/fretboard';
import { CHORDS, parseNote } from '../../core/music';
import type { Arpeggio } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const em = openChordArpeggio({ root: parseNote('E'), id: 'minor' })!;
const e = openChordArpeggio({ root: parseNote('E'), id: 'major' })!;

export const openEmE: Arpeggio = {
  slug: 'open-em-e',
  group: 'openTriads',
  sessions: ['major-or-minor'],
  patterns: [
    {
      id: 'em',
      chord: em.chord,
      formula: CHORDS.minor.formula,
      minFret: em.minFret,
      maxFret: em.maxFret,
      notes: em.notes,
      muted: em.muted,
      directions: ['up', 'down', 'upDown'],
      bpm: 76,
      subdivision: 1,
      beatsPerBar: 4,
    },
    {
      id: 'e',
      chord: e.chord,
      formula: CHORDS.major.formula,
      minFret: e.minFret,
      maxFret: e.maxFret,
      notes: e.notes,
      muted: e.muted,
      directions: ['up', 'down', 'upDown'],
      bpm: 76,
      subdivision: 1,
      beatsPerBar: 4,
    },
  ],
  backing: {
    in: { tonic: 'E', mode: 'minor' },
    bars: [1, 1, { root: '1', id: 'major' }, { root: '1', id: 'major' }],
    style: 'strum',
    bpm: 72,
    keys: ['E', 'A', 'D'],
  },
  copy: { en, vi },
};
