import { choice } from '@shared/core/rng';
import { midiAt, octaveUp, shapeAt } from '../../core/fretboard';
import { parseNote } from '../../core/music';
import { soloWindow } from '../../lessons/solo';
import { fixedBoxPhrase } from '../boxEcho';
import type { Sound } from '../sound';
import type { Drill, DrillOptions } from './types';

const answers = ['single', 'doubleStop', 'octave'] as const;
type Answer = (typeof answers)[number];
const keys = ['A', 'E', 'G'] as const;
type DrillKey = (typeof keys)[number];

const isDrillKey = (key: string): key is DrillKey => (keys as readonly string[]).includes(key);

function phraseEvents(tonic: DrillKey, answer: Answer) {
  const box = soloWindow(parseNote(tonic), 'minorPentatonic');
  const phrase = fixedBoxPhrase(box, ['1', 'b3', '4', '5']);
  return phrase.map((note, at) => {
    const upper =
      answer === 'single'
        ? null
        : answer === 'doubleStop'
          ? shapeAt(note, '4', 1)
          : octaveUp(note);
    return { at, midis: upper ? [note.midi, midiAt(upper)] : [note.midi], length: 1 };
  });
}

function examplesForKey(key: DrillKey): Readonly<Record<Answer, Sound>> {
  return {
    single: { bpm: 88, events: phraseEvents(key, 'single') },
    doubleStop: { bpm: 88, events: phraseEvents(key, 'doubleStop') },
    octave: { bpm: 88, events: phraseEvents(key, 'octave') },
  };
}

const examplesByKey: Readonly<Record<DrillKey, Readonly<Record<Answer, Sound>>>> = {
  A: examplesForKey('A'),
  E: examplesForKey('E'),
  G: examplesForKey('G'),
};

export const singleDoubleOrOctave: Drill = {
  answers,
  keys,
  examples: examplesByKey.A,
  examplesFor(key) {
    return key && isDrillKey(key) ? examplesByKey[key] : examplesByKey.A;
  },
  next(random, previous, options?: DrillOptions) {
    const answer = choice(
      random,
      answers.filter((a) => previous?.run !== 2 || a !== previous.answer),
    );
    const tonic: DrillKey =
      options?.key && isDrillKey(options.key) ? options.key : choice(random, keys);
    const events = phraseEvents(tonic, answer);
    const sound: Sound = { bpm: 88, events };
    return {
      answer,
      detail: tonic,
      sound,
      compare: { bpm: 64, events },
      run: previous?.answer === answer ? (previous.run ?? 1) + 1 : 1,
    };
  },
};
