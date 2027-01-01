import { choice } from '@shared/core/rng';
import { parseNote } from '../../core/music';
import { BLUES_BPM } from '../../lessons/blues';
import { soloWindow } from '../../lessons/solo';
import { fixedBoxPhrase } from '../boxEcho';
import type { Sound } from '../sound';
import type { Drill } from './types';

const answers = ['response', 'repeat'] as const;
type Answer = (typeof answers)[number];

function exchangeSound(call: readonly { readonly midi: number }[], answer: Answer): Sound {
  const response = answer === 'response';
  const reply = response ? [...call].reverse() : call;
  return {
    bpm: BLUES_BPM,
    events: [
      ...call.map((note, at) => ({ at, midis: [note.midi], length: 1 })),
      ...reply.map((note, i) => ({
        at: 4 + i,
        midis: [note.midi],
        length: response && i === 2 ? 2 : 1,
      })),
    ],
  };
}

const exampleCall = fixedBoxPhrase(soloWindow(parseNote('A'), 'minorPentatonic'), ['1', 'b3', '4']);
const EXAMPLES: Readonly<Record<Answer, Sound>> = {
  response: exchangeSound(exampleCall, 'response'),
  repeat: exchangeSound(exampleCall, 'repeat'),
};

export const callAndResponse: Drill = {
  answers,
  examples: EXAMPLES,
  next(random, previous) {
    const answer = choice(
      random,
      answers.filter((a) => previous?.run !== 2 || a !== previous.answer),
    );
    const detail = choice(random, ['A', 'E', 'G', 'D']);
    const box = soloWindow(parseNote(detail), 'minorPentatonic');
    const degrees = choice(random, [
      ['1', 'b3', '4'],
      ['1', '4', '5'],
    ] as const);
    const call = fixedBoxPhrase(box, degrees);
    const sound = exchangeSound(call, answer);
    return {
      answer,
      detail,
      sound,
      compare: sound,
      run: previous?.answer === answer ? (previous.run ?? 1) + 1 : 1,
    };
  },
};
