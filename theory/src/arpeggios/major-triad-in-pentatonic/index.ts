import { majorTriadInPentatonic as buildMajorTriad } from '../../core/fretboard';
import { CHORDS, parseNote } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const gSet = buildMajorTriad(parseNote('G'));
const variantIds = ['i', 'v', 'vi', 'iv'] as const;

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
  bpm: 80,
  subdivision: 1,
  beatsPerBar: 4,
}));

export const majorTriadInPentatonic: Arpeggio = {
  slug: 'major-triad-in-pentatonic',
  group: 'soloing',
  sessions: ['phrasing-and-motifs'],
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
      bpm: 80,
      subdivision: 1,
      beatsPerBar: 4,
    },
    ...chordPatterns,
  ],
  backing: {
    in: { tonic: 'G', mode: 'major' },
    bars: [1, 5, 6, 4],
    style: 'strum',
    bpm: 88,
    keys: ['G', 'C', 'D'],
  },
  copy: { en, vi },
};
