import { topTriadArpeggio, type ArpeggioVoicing } from '../../core/fretboard';
import { CHORDS, parseNote, type Chord, type DegreeLabel } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const cMajor: Chord = { root: parseNote('C'), id: 'major' };
const rootPos = topTriadArpeggio(cMajor, 0)!;
const inv1 = topTriadArpeggio(cMajor, 1)!;
const inv2 = topTriadArpeggio(cMajor, 2, { minFret: 12 })!;
const shapes = [rootPos, inv1, inv2] as const;

function shapePattern(
  id: string,
  voicing: ArpeggioVoicing,
  formula: readonly DegreeLabel[],
): ArpeggioPattern {
  return {
    id,
    chord: voicing.chord,
    formula,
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

export const topMajorTriadInversions: Arpeggio = {
  slug: 'top-major-triad-inversions',
  group: 'openTriads',
  sessions: ['barre-chords'],
  patterns: [
    {
      id: 'all',
      chord: cMajor,
      formula: CHORDS.major.formula,
      minFret: Math.min(...shapes.map((v) => v.minFret)),
      maxFret: Math.max(...shapes.map((v) => v.maxFret)),
      notes: shapes.flatMap((v) => v.notes),
      muted: rootPos.muted,
      bars: shapes.map((v) => ({ chord: v.chord, notes: v.notes })),
      directions: ['up', 'down', 'upDown'],
      bpm: 76,
      subdivision: 1,
      beatsPerBar: 4,
    },
    shapePattern('root', rootPos, ['1', '3', '5']),
    shapePattern('inv1', inv1, ['3', '5', '1']),
    shapePattern('inv2', inv2, ['5', '1', '3']),
  ],
  backing: {
    in: { tonic: 'C', mode: 'major' },
    bars: [1, 4, 5, 1],
    style: 'strum',
    bpm: 80,
    keys: ['C', 'G', 'D'],
  },
  copy: { en, vi },
};
