import {
  guideTonePairs,
  inPositionArpeggios,
  voiceLeadProgression,
} from '../../core/fretboard';
import { CHORDS, parseNote, progression, type Chord } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const [ii, V, I] = progression(parseNote('C'), 'ii-V-I').map((d) => d.chord);
const windowPos = inPositionArpeggios([I!, ii!, V!]);
const box = { minFret: windowPos.minFret, maxFret: windowPos.maxFret };

function iiViPattern(id: string, chords: readonly Chord[]): ArpeggioPattern {
  const pool = inPositionArpeggios(chords, box);
  const flow = voiceLeadProgression(chords, {
    ...box,
    notesPerBar: 4,
    start: '3',
  });
  const lead = flow.bars[0]!.chord;
  return {
    id,
    chord: lead,
    formula: CHORDS[lead.id].formula,
    minFret: box.minFret,
    maxFret: box.maxFret,
    box,
    notes: pool.notes,
    bars: flow.bars,
    guidePairs: guideTonePairs(chords, box.minFret, box.maxFret),
    voiceLeading: true,
    directions: ['up', 'down'],
    starts: ['3', 'b7'],
    bpm: 76,
    subdivision: 1,
    beatsPerBar: 4,
  };
}

export const iiVIVoiceLeading: Arpeggio = {
  slug: 'ii-v-i-voice-leading',
  group: 'soloing',
  sessions: ['guide-tones'],
  patterns: [
    iiViPattern('flow', [ii!, V!, I!, I!]),
    iiViPattern('ii-v', [ii!, V!]),
    iiViPattern('v-i', [V!, I!]),
  ],
  backing: {
    in: { tonic: 'C', mode: 'major' },
    bars: [
      { root: '2', id: 'm7' },
      { root: '5', id: 'dom7' },
      { root: '1', id: 'maj7' },
      { root: '1', id: 'maj7' },
    ],
    style: 'comp',
    bpm: 84,
    keys: ['C', 'G', 'F'],
  },
  copy: { en, vi },
};
