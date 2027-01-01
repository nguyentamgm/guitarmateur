import { choice } from '@shared/core/rng';
import { EIGHTHS_PER_BAR, backingAt } from '../../core/audio';
import { parseNote } from '../../core/music';
import { BEATS_PER_BAR } from '../../core/rhythm';
import { backingBars, soloWindow, toneIn } from '../../lessons/solo';
import { fixedBoxPhrase } from '../boxEcho';
import type { Sound, SoundEvent } from '../sound';
import type { Drill, DrillOptions } from './types';

const answers = ['motif', 'noodling'] as const;
type Answer = (typeof answers)[number];
const KEY_NAMES = ['A', 'E', 'G', 'D'] as const;
// Three bars of eighths in the same four-note register, with no recurring three-note figure.
const run = [0, 1, 2, 3, 2, 0, 3, 1, 3, 0, 2, 1, 0, 2, 3, 0, 1, 3, 2, 1, 3, 1, 0, 3] as const;

function takeSound(key: string, answer: Answer): Sound {
  const tonic = parseNote(key);
  const bars = backingBars('rock', tonic).slice(0, 3);
  const notes = fixedBoxPhrase(soloWindow(tonic, 'minorPentatonic'), ['1', 'b3', '4', '5']);
  const [first, second, , ending] = notes;
  const newEnding = notes.find(
    (note) => note !== ending && note !== second && toneIn(note, bars[2]!.chord),
  )!;
  const backing = bars.flatMap(({ chord }, bar) =>
    Array.from({ length: EIGHTHS_PER_BAR }, (_, eighth): SoundEvent => {
      const hit = backingAt(chord, 'rock', eighth)[0]!;
      return {
        at: bar * BEATS_PER_BAR + eighth / 2,
        midis: hit.midis,
        length: hit.eighths / 2,
        mute: hit.muted,
      };
    }),
  );
  const lead =
    answer === 'motif'
      ? [ending!, ending!, newEnding].flatMap((last, bar) =>
          [first!, second!, last].map((note, beat): SoundEvent => ({
            at: bar * BEATS_PER_BAR + beat,
            midis: [note.midi],
            length: bar === 2 && beat === 2 ? 2 : 1,
          })),
        )
      : run.map((index, eighth): SoundEvent => ({
          at: eighth / 2,
          midis: [notes[index]!.midi],
          length: 0.5,
        }));
  return { bpm: 88, events: [...backing, ...lead].sort((a, b) => a.at - b.at) };
}

function examplesForKey(key: string): Readonly<Record<Answer, Sound>> {
  return {
    motif: takeSound(key, 'motif'),
    noodling: takeSound(key, 'noodling'),
  };
}

const EXAMPLES = examplesForKey(KEY_NAMES[0]!);

export const motifOrNoodling: Drill = {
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
    const chosen =
      options?.key && (KEY_NAMES as readonly string[]).includes(options.key)
        ? options.key
        : undefined;
    const detail = chosen ?? choice(random, KEY_NAMES);
    const sound = takeSound(detail, answer);
    return {
      answer,
      detail,
      sound,
      compare: sound,
      run: previous?.answer === answer ? (previous.run ?? 1) + 1 : 1,
    };
  },
};
