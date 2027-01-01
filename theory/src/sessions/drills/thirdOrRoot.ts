import { choice } from '@shared/core/rng';
import { bassMidi } from '../../core/audio';
import { bluesChord, format, interval, parseNote, type NoteName } from '../../core/music';
import { BEATS_PER_BAR } from '../../core/rhythm';
import { strummed, then, type Sound } from '../sound';
import { chordShape, shapeMidis } from '../voicing';
import type { Drill, DrillOptions } from './types';

const answers = ['third', 'root'] as const;
type Answer = (typeof answers)[number];
const KEY_NAMES = ['A', 'G', 'E', 'D', 'C'] as const;
const KEY_TONICS: readonly NoteName[] = KEY_NAMES.map(parseNote);

function changeSound(tonic: NoteName, answer: Answer): { sound: Sound; fourSymbol: string } {
  const one = shapeMidis(chordShape(bluesChord(tonic, 'I')));
  const four = chordShape(bluesChord(tonic, 'IV'));
  const fourMidis = shapeMidis(four);
  const root = bassMidi(tonic) + 24;
  // The sixth degree of the key is the major third of IV, just below the upper tonic.
  const third = root + interval('6').semitones - 12;
  const landing = answer === 'third' ? third : root;
  return {
    fourSymbol: four.symbol,
    sound: {
      bpm: 80,
      events: [
        strummed(one, 0, BEATS_PER_BAR),
        { at: 0, midis: [root], length: BEATS_PER_BAR },
        strummed(fourMidis, BEATS_PER_BAR, BEATS_PER_BAR),
        { at: BEATS_PER_BAR, midis: [landing], length: BEATS_PER_BAR },
      ],
    },
  };
}

function examplesForTonic(tonic: NoteName): Readonly<Record<Answer, Sound>> {
  return {
    third: changeSound(tonic, 'third').sound,
    root: changeSound(tonic, 'root').sound,
  };
}

const EXAMPLES = examplesForTonic(KEY_TONICS[0]!);

export const thirdOrRoot: Drill = {
  answers,
  keys: KEY_NAMES,
  examples: EXAMPLES,
  examplesFor(key?: string) {
    const tonic = key ? KEY_TONICS.find((t) => format(t) === key) : undefined;
    return tonic ? examplesForTonic(tonic) : EXAMPLES;
  },
  next(random, previous, options?: DrillOptions) {
    const answer = choice(
      random,
      answers.filter((a) => previous?.run !== 2 || a !== previous.answer),
    );
    const chosen = options?.key
      ? KEY_TONICS.find((t) => format(t) === options.key)
      : undefined;
    const tonic = chosen ?? choice(random, KEY_TONICS);
    const other: Answer = answer === 'third' ? 'root' : 'third';
    const { sound, fourSymbol } = changeSound(tonic, answer);
    const alternate = changeSound(tonic, other).sound;
    return {
      answer,
      sound,
      compare: then(alternate, sound),
      detail: fourSymbol,
      vars: { other },
      run: previous?.answer === answer ? (previous.run ?? 1) + 1 : 1,
    };
  },
};
