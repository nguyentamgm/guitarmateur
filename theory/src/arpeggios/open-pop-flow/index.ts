import { openChordArpeggio, type ArpeggioNote } from '../../core/fretboard';
import { CHORDS, diatonicChords, parseNote } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const gDiatonic = diatonicChords({ tonic: parseNote('G'), mode: 'major' });
const flowChords = [1, 4, 5, 6].map((deg) => gDiatonic[deg - 1]!.chord);
const voicings = flowChords.map((chord) => openChordArpeggio(chord)!);
const variantIds = ['g', 'c', 'd', 'em'] as const;

const flowBars = voicings.map((v) => ({
  chord: v.chord,
  notes: v.notes.slice(0, 4),
}));

const flowNotesMap = new Map<string, ArpeggioNote>();
for (const bar of flowBars) {
  for (const n of bar.notes) {
    const key = `${n.string}/${n.fret}`;
    if (!flowNotesMap.has(key)) flowNotesMap.set(key, n);
  }
}

const singlePatterns: ArpeggioPattern[] = voicings.map((v, i) => ({
  id: variantIds[i]!,
  chord: v.chord,
  formula: CHORDS[v.chord.id].formula,
  minFret: v.minFret,
  maxFret: v.maxFret,
  notes: v.notes,
  muted: v.muted,
  directions: ['up', 'down', 'upDown'],
  bpm: 76,
  subdivision: 1,
  beatsPerBar: 4,
}));

export const openPopFlow: Arpeggio = {
  slug: 'open-pop-flow',
  group: 'openTriads',
  sessions: ['the-six-chord'],
  patterns: [
    {
      id: 'flow',
      chord: voicings[0]!.chord,
      formula: CHORDS[voicings[0]!.chord.id].formula,
      minFret: 0,
      maxFret: Math.max(...voicings.map((v) => v.maxFret)),
      notes: [...flowNotesMap.values()],
      bars: flowBars,
      directions: ['up', 'down', 'upDown'],
      bpm: 76,
      subdivision: 1,
      beatsPerBar: 4,
    },
    ...singlePatterns,
  ],
  backing: {
    in: { tonic: 'G', mode: 'major' },
    bars: [1, 4, 5, 6],
    style: 'strum',
    bpm: 76,
    keys: ['G', 'C', 'D'],
  },
  copy: { en, vi },
};
