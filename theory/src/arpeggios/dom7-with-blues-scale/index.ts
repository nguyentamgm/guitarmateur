import { dom7WithBluesScale as buildDom7Blues } from '../../core/fretboard';
import { CHORDS, parseNote, twelveBar, type BluesDegree } from '../../core/music';
import type { Arpeggio, ArpeggioChordSpec, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const BLUES_DOM7: Readonly<Record<BluesDegree, ArpeggioChordSpec>> = {
  I: { root: '1', id: 'dom7' },
  IV: { root: '4', id: 'dom7' },
  V: { root: '5', id: 'dom7' },
};

const aSet = buildDom7Blues(parseNote('A'));
const variantIds = ['i7', 'iv7', 'v7'] as const;

const chordPatterns: ArpeggioPattern[] = aSet.bars.map((bar, i) => ({
  id: variantIds[i]!,
  chord: bar.chord,
  formula: CHORDS[bar.chord.id].formula,
  minFret: aSet.box.minFret,
  maxFret: aSet.box.maxFret,
  box: aSet.box,
  notes: bar.notes,
  scaleContext: aSet.scaleNotes,
  runsByDirection: bar.runsByDirection,
  directions: ['up', 'down', 'upDown'],
  feels: ['shuffle', 'straight'],
  bpm: 80,
  subdivision: 2,
  beatsPerBar: 4,
}));

export const dom7WithBluesScale: Arpeggio = {
  slug: 'dom7-with-blues-scale',
  group: 'soloing',
  sessions: ['guide-tones', 'phrasing-and-motifs'],
  patterns: [
    {
      id: 'flow',
      chord: aSet.bars[0]!.chord,
      formula: CHORDS.dom7.formula,
      minFret: aSet.box.minFret,
      maxFret: aSet.box.maxFret,
      box: aSet.box,
      notes: aSet.bars[0]!.notes,
      scaleContext: aSet.scaleNotes,
      runsByDirection: aSet.runsByDirection,
      directions: ['up', 'down', 'upDown'],
      feels: ['shuffle', 'straight'],
      bpm: 80,
      subdivision: 2,
      beatsPerBar: 4,
    },
    ...chordPatterns,
  ],
  backing: {
    in: { tonic: 'A', mode: 'major' },
    bars: twelveBar().map((degree) => BLUES_DOM7[degree]),
    style: 'shuffle',
    bpm: 84,
    keys: ['A', 'E', 'G'],
  },
  copy: { en, vi },
};
