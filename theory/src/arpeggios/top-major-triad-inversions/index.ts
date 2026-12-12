import { parseNote } from '../../core/music';
import { topTriadInversionPatterns } from '../topTriadInversions';
import type { Arpeggio } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

export const topMajorTriadInversions: Arpeggio = {
  slug: 'top-major-triad-inversions',
  group: 'triads',
  sessions: ['barre-chords'],
  concepts: ['inversion'],
  patterns: topTriadInversionPatterns({ root: parseNote('C'), id: 'major' }, 12),
  backing: {
    in: { tonic: 'C', mode: 'major' },
    bars: [1, 4, 5, 1],
    style: 'strum',
    bpm: 80,
    keys: ['C', 'G', 'D', 'A'],
  },
  copy: { en, vi },
};
