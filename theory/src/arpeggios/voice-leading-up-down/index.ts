import { voiceLeadProgression } from '../../core/fretboard';
import { CHORDS, parseNote, progression, type Chord } from '../../core/music';
import type { Arpeggio, ArpeggioPattern } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

const [I, IV, V] = progression(parseNote('G'), 'I-IV-V').map((d) => d.chord);
const flow = voiceLeadProgression([I!, IV!, V!, I!], { notesPerBar: 4 });
const box = { minFret: flow.minFret, maxFret: flow.maxFret };

function voiceLedPattern(id: string, chords: readonly Chord[]): ArpeggioPattern {
  const data =
    chords.length === 4
      ? flow
      : voiceLeadProgression(chords, { minFret: flow.minFret, maxFret: flow.maxFret, notesPerBar: 4 });
  const lead = data.bars[0]!.chord;
  return {
    id,
    chord: lead,
    formula: CHORDS[lead.id].formula,
    minFret: flow.minFret,
    maxFret: flow.maxFret,
    box,
    notes: data.notes,
    bars: data.bars,
    voiceLeading: true,
    directions: ['up', 'down'],
    bpm: 76,
    subdivision: 1,
    beatsPerBar: 4,
  };
}

export const voiceLeadingUpDown: Arpeggio = {
  slug: 'voice-leading-up-down',
  group: 'soloing',
  sessions: ['guide-tones'],
  patterns: [
    voiceLedPattern('flow', [I!, IV!, V!, I!]),
    voiceLedPattern('i-iv', [I!, IV!]),
    voiceLedPattern('iv-v', [IV!, V!]),
    voiceLedPattern('v-i', [V!, I!]),
  ],
  backing: {
    in: { tonic: 'G', mode: 'major' },
    bars: [1, 4, 5, 1],
    style: 'strum',
    bpm: 80,
    keys: ['G', 'C', 'D'],
  },
  copy: { en, vi },
};
