import type { Session } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

export const chordChanges: Session = {
  slug: 'chord-changes',
  path: 'accompany',
  stage: 'B',
  concepts: ['K8.1', 'K1.4'],
  settings: ['strumSpeed'],
  parts: {
    listen: [
      {
        kind: 'changeTap',
        key: 'slow',
        in: { tonic: 'G', mode: 'major' },
        keys: ['G', 'D', 'A'],
        pool: [1, 4, 5],
        holds: [2, 3],
        bars: 8,
        bpm: 80,
      },
    ],
    understand: [{ kind: 'lesson', key: 'strum', lesson: 'rhythm', step: 'strum' }],
    play: [
      {
        kind: 'chords',
        key: 'shapes',
        in: { tonic: 'G', mode: 'major' },
        chords: [1, 4, 5],
      },
      {
        kind: 'strumAlong',
        key: 'warmup',
        in: { tonic: 'G', mode: 'major' },
        bars: [1, 1, 1, 1],
        bpm: 65,
        pattern: 'D-D-D-DU',
        countIn: true,
      },
      {
        kind: 'strumAlong',
        key: 'pattern',
        in: { tonic: 'G', mode: 'major' },
        bars: [1, 1, 4, 4, 5, 5, 1, 1],
        bpm: 70,
        pattern: 'D-D-D-DU',
        countIn: true,
      },
    ],
    challenge: [
      {
        kind: 'changeTap',
        key: 'fast',
        in: { tonic: 'G', mode: 'major' },
        keys: ['G', 'D', 'A'],
        pool: [1, 4, 5],
        holds: [1, 2],
        bars: 8,
        bpm: 90,
      },
      {
        kind: 'strumAlong',
        key: 'fastStrum',
        in: { tonic: 'G', mode: 'major' },
        keys: ['G', 'D', 'A'],
        bars: [1, 4, 5, 1],
        bpm: 80,
        pattern: 'D-D-D-DU',
        countIn: true,
      },
    ],
  },
  checkAnswers: [1, 0, 2],
  copy: { en, vi },
};
