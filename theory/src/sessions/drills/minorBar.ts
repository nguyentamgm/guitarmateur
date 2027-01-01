import { chordSymbol, diatonicChords, parseNote, type Chord } from '../../core/music';
import { strummed, type Sound, type SoundEvent } from '../sound';
import { chordShape, shapeMidis } from '../voicing';
import type { Drill, DrillQuestion } from './types';

const ANSWERS = ['2', '3', '4'] as const;
export type MinorBarAnswer = (typeof ANSWERS)[number];

const TONIC = parseNote('G');
const DIATONIC = diatonicChords({ tonic: TONIC, mode: 'major' }).map((d) => d.chord);
const HOME = DIATONIC[0]!;
const IV_CHORD = DIATONIC[3]!;
const V_CHORD = DIATONIC[4]!;
const VI_CHORD = DIATONIC[5]!;
const OTHER_DEGREES = [1, 4, 5] as const;

const pick = <T>(items: readonly T[], random: () => number): T =>
  items[Math.min(items.length - 1, Math.floor(random() * items.length))]!;

function fourBarSound(barsChords: readonly Chord[], holdBarIdx?: number): Sound {
  const events: SoundEvent[] = [];
  for (let barIdx = 0; barIdx < barsChords.length; barIdx++) {
    const midis = shapeMidis(chordShape(barsChords[barIdx]!));
    if (barIdx === holdBarIdx) {
      events.push(strummed(midis, barIdx * 4, 4));
    } else {
      for (let beat = 0; beat < 4; beat++) {
        events.push(strummed(midis, barIdx * 4 + beat, 1));
      }
    }
  }
  return { bpm: 85, events };
}

// Worked-example previews in G with vi (Em) in bar 2, 3 or 4.
const EXAMPLES: Readonly<Record<MinorBarAnswer, Sound>> = {
  '2': fourBarSound([HOME, VI_CHORD, IV_CHORD, V_CHORD]),
  '3': fourBarSound([HOME, V_CHORD, VI_CHORD, IV_CHORD]),
  '4': fourBarSound([HOME, IV_CHORD, V_CHORD, VI_CHORD]),
};

export const minorBar: Drill = {
  answers: ANSWERS,
  examples: EXAMPLES,
  next(random: () => number, previous?: DrillQuestion): DrillQuestion {
    const availableAnswers =
      previous && previous.run === 2
        ? ANSWERS.filter((a) => a !== previous.answer)
        : ANSWERS;

    const answer = pick(availableAnswers, random);
    const run = previous && previous.answer === answer ? (previous.run ?? 1) + 1 : 1;

    const viBarIdx = Number(answer) - 1; // 1, 2, or 3 (0-indexed)

    // Bar 1 (index 0) is always I
    const barsChords = [HOME, HOME, HOME, HOME];
    for (let i = 1; i < 4; i++) {
      if (i === viBarIdx) {
        barsChords[i] = VI_CHORD;
      } else {
        const deg = pick(OTHER_DEGREES, random);
        barsChords[i] = DIATONIC[deg - 1]!;
      }
    }

    return {
      answer,
      sound: fourBarSound(barsChords),
      compare: fourBarSound(barsChords, viBarIdx),
      detail: chordSymbol(VI_CHORD),
      chord: VI_CHORD,
      run,
    };
  },
};
