import { choice } from '@shared/core/rng';
import { parseNote } from '../../core/music';
import { BEATS_PER_BAR } from '../../core/rhythm';
import { sevenPositions, type NeckNote } from '../../lessons/three-per-string';
import { then, type Sound } from '../sound';
import type { Drill, DrillOptions } from './types';

const answers = ['eighths', 'triplets'] as const;
type Answer = (typeof answers)[number];
const KEY_NAMES = ['G', 'A', 'C', 'D'] as const;

function runAt(notes: readonly NeckNote[], perBeat: 2 | 3): Sound {
  return {
    bpm: 76,
    events: notes.slice(0, BEATS_PER_BAR * perBeat).map((note, i) => ({
      at: i / perBeat,
      midis: [note.midi],
      length: 1 / perBeat,
      click: i === 0 ? 'accent' : i % perBeat === 0 ? 'plain' : undefined,
    })),
  };
}

function runForKey(key: string, answer: Answer): Sound {
  const notes = sevenPositions(parseNote(key))[0]!.notes;
  return runAt(notes, answer === 'eighths' ? 2 : 3);
}

function examplesForKey(key: string): Readonly<Record<Answer, Sound>> {
  return {
    eighths: runForKey(key, 'eighths'),
    triplets: runForKey(key, 'triplets'),
  };
}

const EXAMPLES = examplesForKey(KEY_NAMES[0]!);

export const dupleOrTripletRun: Drill = {
  answers,
  keys: KEY_NAMES,
  examples: EXAMPLES,
  examplesFor(key?: string) {
    const valid = key && (KEY_NAMES as readonly string[]).includes(key) ? key : undefined;
    return valid ? examplesForKey(valid) : EXAMPLES;
  },
  next(random, previous, options?: DrillOptions) {
    const answer = choice(
      random,
      answers.filter((a) => previous?.run !== 2 || a !== previous.answer),
    );
    const other: Answer = answer === 'eighths' ? 'triplets' : 'eighths';
    const detail =
      options?.key && (KEY_NAMES as readonly string[]).includes(options.key)
        ? options.key
        : choice(random, KEY_NAMES);
    const notes = sevenPositions(parseNote(detail))[0]!.notes;
    const perBeat = answer === 'eighths' ? 2 : 3;
    const sound = runAt(notes, perBeat);
    return {
      answer,
      detail,
      vars: { other },
      sound,
      compare: then(runAt(notes, perBeat === 2 ? 3 : 2), sound),
      run: previous?.answer === answer ? (previous.run ?? 1) + 1 : 1,
    };
  },
};
