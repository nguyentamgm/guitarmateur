import { inPositionArpeggios } from '../../core/fretboard';
import { CHORDS, parseNote, progression } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const [I, IV, V] = progression(parseNote('G'), 'I-IV-V').map((d) => d.chord);
const inPos = inPositionArpeggios([I!, IV!, V!, I!]);
const box = { minFret: inPos.minFret, maxFret: inPos.maxFret };
const variantIds = ['i', 'iv', 'v'] as const;

const singlePatterns: ArpeggioPattern[] = inPos.bars.slice(0, 3).map((bar, i) => ({
  id: variantIds[i]!,
  chord: bar.chord,
  formula: CHORDS[bar.chord.id].formula,
  minFret: inPos.minFret,
  maxFret: inPos.maxFret,
  box,
  notes: bar.notes,
  directions: ['up', 'down', 'upDown'],
  starts: ['1', '3', '5'],
  bpm: 76,
  subdivision: 2,
  beatsPerBar: 4,
}));

export const inPositionIIvV: Arpeggio = {
  slug: 'in-position-i-iv-v',
  group: 'soloing',
  sessions: ['chord-tones-in-the-box'],
  patterns: [
    {
      id: 'flow',
      chord: I!,
      formula: CHORDS[I!.id].formula,
      minFret: inPos.minFret,
      maxFret: inPos.maxFret,
      box,
      notes: inPos.notes,
      bars: inPos.bars.map((b) => ({ chord: b.chord, notes: b.notes })),
      fitBars: true,
      directions: ['up', 'down', 'upDown'],
      starts: ['1', '3', '5'],
      bpm: 76,
      subdivision: 2,
      beatsPerBar: 4,
    },
    ...singlePatterns,
  ],
  backing: {
    in: { tonic: 'G', mode: 'major' },
    bars: [1, 4, 5, 1],
    style: 'strum',
    bpm: 80,
    keys: ['G', 'C', 'A'],
  },
  copy: { en, vi },
};
