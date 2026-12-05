import {
  bluesDom7Arpeggios,
  type ArpeggioNote,
  type ArpeggioVoicing,
} from '../../core/fretboard';
import { CHORDS, parseNote, twelveBar, type BluesDegree } from '../../core/music';
import type { Arpeggio, ArpeggioChordSpec, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const BLUES_BPM = 84;

const BLUES_DOM7: Readonly<Record<BluesDegree, ArpeggioChordSpec>> = {
  I: { root: '1', id: 'dom7' },
  IV: { root: '4', id: 'dom7' },
  V: { root: '5', id: 'dom7' },
};

const aBlues = bluesDom7Arpeggios(parseNote('A'));

const combinedNotesMap = new Map<string, ArpeggioNote>();
for (const bar of aBlues.bars) {
  for (const n of bar.notes) {
    const key = `${n.string}/${n.fret}`;
    if (!combinedNotesMap.has(key)) combinedNotesMap.set(key, n);
  }
}

function shapePattern(id: string, voicing: ArpeggioVoicing): ArpeggioPattern {
  return {
    id,
    chord: voicing.chord,
    formula: CHORDS.dom7.formula,
    minFret: aBlues.minFret,
    maxFret: aBlues.maxFret,
    box: { minFret: voicing.minFret, maxFret: voicing.maxFret },
    notes: voicing.notes,
    muted: voicing.muted,
    directions: ['up', 'down', 'upDown'],
    feels: ['shuffle', 'straight'],
    bpm: BLUES_BPM,
    subdivision: 2,
    beatsPerBar: 4,
  };
}

export const blues12BarDom7: Arpeggio = {
  slug: 'blues-12-bar-dom7',
  group: 'neckAndSevenths',
  sessions: ['shuffle-and-twelve-bar', 'first-blues-licks'],
  patterns: [
    {
      id: 'blues',
      chord: aBlues.shapes.I.chord,
      formula: CHORDS.dom7.formula,
      minFret: aBlues.minFret,
      maxFret: aBlues.maxFret,
      notes: [...combinedNotesMap.values()],
      bars: aBlues.bars.map((b) => ({ chord: b.chord, notes: b.notes })),
      directions: ['up', 'down', 'upDown'],
      feels: ['shuffle', 'straight'],
      bpm: BLUES_BPM,
      subdivision: 2,
      beatsPerBar: 4,
    },
    shapePattern('i7', aBlues.shapes.I),
    shapePattern('iv7', aBlues.shapes.IV),
    shapePattern('v7', aBlues.shapes.V),
  ],
  backing: {
    in: { tonic: 'A', mode: 'major' },
    bars: twelveBar().map((degree) => BLUES_DOM7[degree]),
    style: 'shuffle',
    bpm: BLUES_BPM,
    keys: ['A', 'E', 'G'],
  },
  copy: { en, vi },
};
