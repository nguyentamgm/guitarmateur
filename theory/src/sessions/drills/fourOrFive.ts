import {
  chordSymbol,
  diatonicChords,
  format,
  parseNote,
  type Chord,
  type NoteName,
} from '../../core/music';
import { strummed, then, type Sound, type SoundEvent } from '../sound';
import { chordShape, shapeMidis } from '../voicing';
import type { Drill, DrillOptions, DrillQuestion } from './types';

const KEY_NAMES = ['G', 'D', 'A', 'C'] as const;

const KEY_TONICS: readonly NoteName[] = KEY_NAMES.map(parseNote);

const ANSWERS = ['IV', 'V'] as const;

const pick = <T>(items: readonly T[], random: () => number): T =>
  items[Math.min(items.length - 1, Math.floor(random() * items.length))]!;

function strumEvents(chords: readonly Chord[], beats = 2): readonly SoundEvent[] {
  return chords.map((c, i) => strummed(shapeMidis(chordShape(c)), i * beats, beats));
}

function examplesForTonic(tonic: NoteName): Readonly<Record<(typeof ANSWERS)[number], Sound>> {
  const chords = diatonicChords({ tonic, mode: 'major' }).map((d) => d.chord);
  return {
    IV: { bpm: 80, events: strumEvents([chords[0]!, chords[3]!, chords[0]!], 2) },
    V: { bpm: 80, events: strumEvents([chords[0]!, chords[4]!, chords[0]!], 2) },
  };
}

const EXAMPLES = examplesForTonic(KEY_TONICS[0]!);

export const fourOrFive: Drill = {
  answers: ANSWERS,
  keys: KEY_NAMES,
  examples: EXAMPLES,
  examplesFor(key?: string) {
    const tonic = key ? KEY_TONICS.find((t) => format(t) === key) : undefined;
    return tonic ? examplesForTonic(tonic) : EXAMPLES;
  },
  next(random: () => number, previous?: DrillQuestion, options?: DrillOptions): DrillQuestion {
    const chosen = options?.key
      ? KEY_TONICS.find((t) => format(t) === options.key)
      : undefined;
    const tonic = chosen ?? pick(KEY_TONICS, random);

    let answer: (typeof ANSWERS)[number];
    let run: number;
    if (previous && previous.run === 2) {
      // Never the same answer three times in a row
      answer = previous.answer === 'IV' ? 'V' : 'IV';
      run = 1;
    } else {
      answer = random() < 0.5 ? 'IV' : 'V';
      run = previous && previous.answer === answer ? (previous.run ?? 1) + 1 : 1;
    }

    const diatonic = diatonicChords({ tonic, mode: 'major' }).map((d) => d.chord);
    const home = diatonic[0]!;
    const iv = diatonic[3]!;
    const v = diatonic[4]!;

    const middle = answer === 'IV' ? iv : v;
    const other = answer === 'IV' ? v : iv;

    const questionChords = [home, middle, home];
    const sound: Sound = {
      bpm: 80,
      events: strumEvents(questionChords, 2),
    };

    const otherSound: Sound = {
      bpm: 80,
      events: strumEvents([home, other, home], 2),
    };

    const compare = then(otherSound, sound, 1);
    const rootMidi = shapeMidis(chordShape(home))[0]!;
    const hintSound: Sound = {
      bpm: 80,
      events: [{ at: 0, midis: [rootMidi], length: 2 }],
    };
    const detail = questionChords.map(chordSymbol).join(' – ');

    const otherAnswer: (typeof ANSWERS)[number] = answer === 'IV' ? 'V' : 'IV';

    return {
      answer,
      sound,
      compare,
      hintSound,
      detail,
      vars: { other: otherAnswer },
      chord: home,
      run,
    };
  },
};
