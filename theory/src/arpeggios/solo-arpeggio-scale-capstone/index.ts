import { soloCapstone as buildSoloCapstone } from '../../core/fretboard';
import { CHORDS, parseNote } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const gSet = buildSoloCapstone(parseNote('G'));
const variantIds = ['i', 'vi', 'iv', 'v'] as const;

const chordPatterns: ArpeggioPattern[] = gSet.bars.map((bar, i) => ({
  id: variantIds[i]!,
  chord: bar.chord,
  formula: CHORDS[bar.chord.id].formula,
  minFret: gSet.box.minFret,
  maxFret: gSet.box.maxFret,
  box: gSet.box,
  notes: bar.notes,
  scaleContext: gSet.scaleNotes,
  runsByDirection: bar.runsByDirection,
  directions: ['up', 'down', 'upDown'],
  bpm: 88,
  subdivision: 1,
  beatsPerBar: 4,
}));

export const soloArpeggioScaleCapstone: Arpeggio = {
  slug: 'solo-arpeggio-scale-capstone',
  group: 'soloing',
  sessions: ['your-first-solo'],
  patterns: [
    {
      id: 'flow',
      chord: gSet.bars[0]!.chord,
      formula: CHORDS.major.formula,
      minFret: gSet.box.minFret,
      maxFret: gSet.box.maxFret,
      box: gSet.box,
      notes: gSet.bars[0]!.notes,
      scaleContext: gSet.scaleNotes,
      runsByDirection: gSet.runsByDirection,
      directions: ['up', 'down', 'upDown'],
      bpm: 88,
      subdivision: 1,
      beatsPerBar: 4,
    },
    ...chordPatterns,
  ],
  backing: {
    in: { tonic: 'G', mode: 'major' },
    bars: [1, 6, 4, 5],
    style: 'strum',
    bpm: 88,
    keys: ['G', 'A', 'C'],
  },
  copy: { en, vi },
};
