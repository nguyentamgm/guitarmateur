import { minorTriadInBox1 as buildBox1 } from '../../core/fretboard';
import { CHORDS, parseNote } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

function box1Pattern(id: string, root: string): ArpeggioPattern {
  const tonic = parseNote(root);
  const data = buildBox1(tonic);
  return {
    id,
    chord: { root: tonic, id: 'minor' },
    formula: CHORDS.minor.formula,
    minFret: data.box.minFret,
    maxFret: data.box.maxFret,
    box: data.box,
    notes: data.chordNotes,
    scaleContext: data.scaleNotes,
    runsByDirection: data.runsByDirection,
    directions: ['up', 'down', 'upDown'],
    bpm: 76,
    subdivision: 1,
    beatsPerBar: 4,
  };
}

export const minorTriadInBox1: Arpeggio = {
  slug: 'minor-triad-in-box-1',
  group: 'soloing',
  sessions: ['chord-tones-in-the-box'],
  patterns: [
    box1Pattern('am', 'A'),
    box1Pattern('em', 'E'),
    box1Pattern('gm', 'G'),
  ],
  backing: {
    in: { tonic: 'A', mode: 'minor' },
    bars: [1, 1, 4, 4],
    style: 'rock',
    fullChords: true,
    bpm: 84,
    keys: ['Am', 'Em', 'Gm'],
  },
  copy: { en, vi },
};
