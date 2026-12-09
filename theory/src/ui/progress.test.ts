import { LESSONS } from '../lessons';
import {
  DONE_AFTER,
  PROGRESS_STORAGE_KEY,
  QUIZZES,
  RECENT,
  accuracy,
  loadProgress,
  lessonStatus,
  recordAnswer,
  storeAnswer,
  type Progress,
} from './progress';

const DAY = 24 * 60 * 60 * 1000;
const NOW = 100 * DAY;

function memory(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (k: string) => data[k] ?? null,
    setItem: (k: string, v: string) => {
      data[k] = v;
    },
  };
}

const answers = (id: (typeof QUIZZES)[number]['id'], pattern: string, at: number, start: Progress = {}): Progress =>
  [...pattern].reduce((p, c) => recordAnswer(p, id, c === '1', at), start);

describe('quiz registry', () => {
  it('points every quiz at a real lesson step', () => {
    for (const q of QUIZZES) {
      const lesson = LESSONS.find((l) => l.slug === q.slug);
      expect(lesson?.steps.some((s) => s.id === q.step)).toBe(true);
    }
  });
});

describe('recordAnswer', () => {
  it('counts answers, the running streak and the best streak', () => {
    const p = answers('barre-find', '1110110', NOW);
    expect(p['barre-find']).toMatchObject({ right: 5, total: 7, streak: 0, bestStreak: 3, lastAt: NOW });
  });

  it('keeps only the last RECENT answers for accuracy', () => {
    const p = answers('keys-home', '0'.repeat(10) + '1'.repeat(RECENT), NOW);
    expect(p['keys-home']!.recent).toHaveLength(RECENT);
    expect(accuracy(p['keys-home'])).toBe(1);
    expect(p['keys-home']!.total).toBe(RECENT + 10);
  });

  it('leaves other quizzes alone', () => {
    const p = answers('blues-bend', '1', NOW, answers('chords-build', '10', NOW - DAY));
    expect(p['chords-build']).toMatchObject({ right: 1, total: 2, lastAt: NOW - DAY });
  });
});

describe('lessonStatus', () => {
  it('is new before any answer, and null for a lesson with no quiz', () => {
    expect(lessonStatus({}, 'blues')).toBe('new');
    expect(lessonStatus(answers('barre-find', '1', NOW), 'blues')).toBe('new');
    expect(lessonStatus({}, 'rhythm')).toBeNull();
  });

  it('is started after one answer, right or wrong', () => {
    expect(lessonStatus(answers('blues-bend', '1', NOW), 'blues')).toBe('started');
    expect(lessonStatus(answers('blues-bend', '000', NOW), 'blues')).toBe('started');
  });

  it('is done once DONE_AFTER recent answers are at least 80% right', () => {
    const short = '1'.repeat(DONE_AFTER - 1);
    expect(lessonStatus(answers('blues-bend', short, NOW), 'blues')).toBe('started');
    expect(lessonStatus(answers('blues-bend', short + '1', NOW), 'blues')).toBe('done');
    expect(lessonStatus(answers('blues-bend', '11111111' + '00', NOW), 'blues')).toBe('done'); // 80%
    expect(lessonStatus(answers('blues-bend', '1111111' + '000', NOW), 'blues')).toBe('started'); // 70%
  });

  it('goes back to started when recent answers slip under 80%', () => {
    const p = answers('blues-bend', '1'.repeat(RECENT) + '00000', NOW);
    expect(lessonStatus(p, 'blues')).toBe('started');
  });
});

describe('storage', () => {
  it('stores each answer and reads it back', () => {
    const store = memory();
    storeAnswer('blues-bend', true, NOW, store);
    const p = storeAnswer('blues-bend', false, NOW, store);
    expect(loadProgress(store)).toEqual(p);
    expect(p['blues-bend']).toMatchObject({ right: 1, total: 2 });
    expect(Object.keys(store.data)).toEqual([PROGRESS_STORAGE_KEY]);
  });

  it('keeps answers another tab saved meanwhile', () => {
    const store = memory();
    storeAnswer('blues-bend', true, NOW, store);
    // Another tab writes barre answers to the same storage.
    storeAnswer('barre-find', true, NOW, store);
    const p = storeAnswer('blues-bend', true, NOW, store);
    expect(p['barre-find']).toMatchObject({ total: 1 });
    expect(p['blues-bend']).toMatchObject({ total: 2 });
  });

  it('leaves quizzes it does not know untouched, for newer versions', () => {
    const later = { right: 1, total: 1, streak: 1, bestStreak: 1, recent: [true], lastAt: NOW };
    const store = memory({ [PROGRESS_STORAGE_KEY]: JSON.stringify({ 'solo-target': later }) });
    expect(loadProgress(store)).toEqual({});
    storeAnswer('keys-home', true, NOW, store);
    expect(JSON.parse(store.data[PROGRESS_STORAGE_KEY]!)['solo-target']).toEqual(later);
  });

  it('drops broken and impossible records, and survives garbage', () => {
    const good = answers('blues-bend', '1', NOW)['blues-bend']!;
    const store = memory({
      [PROGRESS_STORAGE_KEY]: JSON.stringify({
        'blues-bend': good,
        'keys-home': { ...good, right: 5, total: 2 },
        'barre-find': { ...good, recent: ['yes'] },
        'chords-build': { ...good, streak: 9 },
        'fretboard-root': { ...good, recent: [true, true, true] },
        nope: good,
      }),
    });
    expect(loadProgress(store)).toEqual({ 'blues-bend': good });
    expect(loadProgress(memory({ [PROGRESS_STORAGE_KEY]: '{not json' }))).toEqual({});
    expect(loadProgress(memory({ [PROGRESS_STORAGE_KEY]: '[1]' }))).toEqual({});
    expect(loadProgress(null)).toEqual({});
  });

  it('never throws when storage does, and still counts the answer for this visit', () => {
    const broken = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('full');
      },
    };
    expect(loadProgress(broken)).toEqual({});
    expect(storeAnswer('keys-home', true, NOW, broken)['keys-home']).toMatchObject({ total: 1 });
  });
});
