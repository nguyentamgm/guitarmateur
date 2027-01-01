import { choice } from '@shared/core/rng';
import { parseNote } from '../../core/music';
import { BEATS_PER_BAR } from '../../core/rhythm';
import { POWER_CHORD_LENGTH, POWER_RIFF_BPM, powerRiff } from '../powerRiff';
import { then, type Sound } from '../sound';
import type { Drill, DrillOptions } from './types';

const answers = ['muted', 'open'] as const;
type Answer = (typeof answers)[number];
const keys = ['E', 'A', 'G'] as const;
type RiffKey = (typeof keys)[number];

const riffs: Readonly<Record<RiffKey, ReturnType<typeof powerRiff>>> = {
  E: powerRiff(parseNote('E')),
  A: powerRiff(parseNote('A')),
  G: powerRiff(parseNote('G')),
};

function riffSound(key: RiffKey, mute: boolean): Sound {
  return {
    bpm: POWER_RIFF_BPM,
    events: [
      ...riffs[key].map(({ cell, midis }) => ({ at: cell / 2, midis, length: POWER_CHORD_LENGTH, mute })),
      { at: BEATS_PER_BAR - 1, length: 1 }, // Keep the last beat silent in both passes.
    ],
  };
}

function examplesForKey(key: RiffKey): Readonly<Record<Answer, Sound>> {
  return {
    muted: riffSound(key, true),
    open: riffSound(key, false),
  };
}

const EXAMPLES = examplesForKey(keys[0]);

function resolveKey(key?: string): RiffKey | undefined {
  return keys.find((k) => k === key);
}

export const muteOrOpen: Drill = {
  answers,
  keys,
  examples: EXAMPLES,
  examplesFor(key?: string) {
    const resolved = resolveKey(key);
    return resolved ? examplesForKey(resolved) : EXAMPLES;
  },
  next(random, previous, options?: DrillOptions) {
    const answer = choice(
      random,
      answers.filter((a) => previous?.run !== 2 || a !== previous.answer),
    );
    const key = resolveKey(options?.key) ?? choice(random, keys);
    const mute = answer === 'muted';
    const other: Answer = mute ? 'open' : 'muted';
    const sound = riffSound(key, mute);
    return {
      answer,
      detail: key,
      sound,
      compare: then(riffSound(key, !mute), sound, 0),
      vars: { other },
      run: previous?.answer === answer ? (previous.run ?? 1) + 1 : 1,
    };
  },
};
