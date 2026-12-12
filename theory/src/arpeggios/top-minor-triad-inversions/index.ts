import { parseNote } from '../../core/music';
import { topTriadInversionPatterns } from '../topTriadInversions';
import type { Arpeggio } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

export const topMinorTriadInversions: Arpeggio = {
  slug: 'top-minor-triad-inversions',
  group: 'triads',
  sessions: ['barre-chords'],
  concepts: ['inversion'],
  patterns: topTriadInversionPatterns({ root: parseNote('C'), id: 'minor' }, 11),
  backing: {
    in: { tonic: 'C', mode: 'minor' },
    bars: [1, 4, 5, 1],
    style: 'strum',
    bpm: 80,
    keys: ['C', 'A', 'E', 'D'],
  },
  copy: { en, vi },
};
