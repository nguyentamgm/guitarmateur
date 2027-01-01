import { choice } from '@shared/core/rng';
import { midiAt, positions, sequence } from '../../core/fretboard';
import { parseNote } from '../../core/music';
import type { Sound, SoundEvent } from '../sound';
import type { Drill } from './types';

const answers = ['straight', 'threes', 'skips'] as const;
type Answer = (typeof answers)[number];
const KEYS = ['A', 'G', 'E', 'D'] as const;
type KeyName = (typeof KEYS)[number];

function patternEvents(key: KeyName, answer: Answer): readonly SoundEvent[] {
  const tonic = parseNote(key);
  const box = positions({ tonic, scale: 'minorPentatonic', notesPerString: 2 })[0]!;
  const notes = box.notes.slice(0, 8);
  const kind = answer === 'skips' ? 'skip' : answer;
  // End after a complete group, with an eighth note between attacks as in the lesson.
  return sequence(notes.length, kind, 'up')
    .slice(0, kind === 'threes' ? 9 : 8)
    .map((note, i) => ({ at: i / 2, midis: [midiAt(notes[note]!)], length: 0.5 }));
}

const EXAMPLES: Readonly<Record<Answer, Sound>> = {
  straight: { bpm: 110, events: patternEvents('A', 'straight') },
  threes: { bpm: 110, events: patternEvents('A', 'threes') },
  skips: { bpm: 110, events: patternEvents('A', 'skips') },
};

export const sequenceKind: Drill = {
  answers,
  examples: EXAMPLES,
  next(random, previous) {
    const answer = choice(
      random,
      answers.filter((a) => previous?.run !== 2 || a !== previous.answer),
    );
    const detail = choice(random, KEYS);
    const events = patternEvents(detail, answer);

    return {
      answer,
      detail,
      sound: { bpm: 110, events },
      compare: { bpm: 80, events },
      run: previous?.answer === answer ? (previous.run ?? 1) + 1 : 1,
    };
  },
};
