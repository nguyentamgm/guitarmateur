import { choice } from '@shared/core/rng';
import { parseNote } from '../../core/music';
import { soloWindow } from '../../lessons/solo';
import { boxEchoSound, fixedBoxPhrase } from '../boxEcho';
import { then, type Sound } from '../sound';
import type { Drill } from './types';

const answers = ['withBlue', 'plain'] as const;
type Answer = (typeof answers)[number];
const degrees = {
  withBlue: ['1', 'b3', '4', 'b5', '5'],
  plain: ['1', 'b3', '4', '5', 'b7'],
} as const;

const exampleBox = soloWindow(parseNote('A'), 'minorBlues');
const EXAMPLES: Readonly<Record<Answer, Sound>> = {
  withBlue: boxEchoSound(fixedBoxPhrase(exampleBox, degrees.withBlue)),
  plain: boxEchoSound(fixedBoxPhrase(exampleBox, degrees.plain)),
};

export const hasBlueNote: Drill = {
  answers,
  examples: EXAMPLES,
  next(random, previous) {
    const answer = choice(
      random,
      answers.filter((a) => previous?.run !== 2 || a !== previous.answer),
    );
    const detail = choice(random, ['A', 'E', 'G', 'D', 'C']);
    const box = soloWindow(parseNote(detail), 'minorBlues');
    const descending = random() < 0.5;
    const phrase = (id: Answer) => {
      const notes = fixedBoxPhrase(box, degrees[id]);
      return boxEchoSound(descending ? notes.reverse() : notes);
    };
    const other: Answer = answer === 'withBlue' ? 'plain' : 'withBlue';
    const sound = phrase(answer);
    return {
      answer,
      detail,
      sound,
      compare: then(phrase(other), sound),
      vars: { other },
      run: previous?.answer === answer ? (previous.run ?? 1) + 1 : 1,
    };
  },
};
