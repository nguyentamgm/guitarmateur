import { topTriadArpeggio } from '../../core/fretboard';
import { CHORDS, parseNote } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

function rootTriadPattern(id: string, root: string): ArpeggioPattern {
  const voicing = topTriadArpeggio({ root: parseNote(root), id: 'major' }, 0)!;
  return {
    id,
    chord: voicing.chord,
    formula: CHORDS.major.formula,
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

export const topMajorTriadRoot: Arpeggio = {
  slug: 'top-major-triad-root',
  group: 'openTriads',
  sessions: ['chord-family', 'barre-chords'],
  patterns: [
    rootTriadPattern('c', 'C'),
    rootTriadPattern('d', 'D'),
    rootTriadPattern('g', 'G'),
    rootTriadPattern('a', 'A'),
  ],
  backing: {
    in: { tonic: 'G', mode: 'major' },
    bars: [1, 4, 5, 1],
    style: 'strum',
    bpm: 80,
    keys: ['G', 'C', 'D', 'A'],
  },
  copy: { en, vi },
};
