import { topTriadArpeggio } from '../../core/fretboard';
import { CHORDS, parseNote } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

function minorRootTriadPattern(id: string, root: string): ArpeggioPattern {
  const voicing = topTriadArpeggio({ root: parseNote(root), id: 'minor' }, 0)!;
  return {
    id,
    chord: voicing.chord,
    formula: CHORDS.minor.formula,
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

export const topMinorTriadRoot: Arpeggio = {
  slug: 'top-minor-triad-root',
  group: 'openTriads',
  sessions: ['minor-keys'],
  patterns: [
    minorRootTriadPattern('cm', 'C'),
    minorRootTriadPattern('dm', 'D'),
    minorRootTriadPattern('em', 'E'),
    minorRootTriadPattern('am', 'A'),
  ],
  backing: {
    in: { tonic: 'A', mode: 'minor' },
    bars: [1, 4, 5, 1],
    style: 'strum',
    bpm: 80,
    keys: ['A', 'E', 'D'],
  },
  copy: { en, vi },
};
