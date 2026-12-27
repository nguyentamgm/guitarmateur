import { act, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { UI } from '../../i18n';
import type { Drill } from '../../sessions/drills';
import type { ListenCopy } from '../../sessions/types';
import { Ctx, type TheoryContext } from '../context';
import { ListenDrill } from './ListenDrill';

const roots: Root[] = [];
function render(el: ReactElement) {
  const container = document.createElement('div');
  const root = createRoot(container);
  roots.push(root);
  act(() => root.render(el));
  return container;
}

afterEach(() => {
  for (const root of roots.splice(0)) act(() => root.unmount());
});

function click(el: Element | null) {
  act(() => {
    el?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
}

const mockPlayer = {
  pluck: vi.fn(),
  mute: vi.fn(),
  click: vi.fn(),
  cancel: vi.fn(),
  close: vi.fn(),
  unlock: vi.fn().mockResolvedValue(undefined),
  loadSample: vi.fn().mockResolvedValue(undefined),
  samplesLoaded: () => true,
  setEnabled: vi.fn(),
  enabled: true,
  now: () => 0,
  setLevels: vi.fn(),
};

const mockCtx: TheoryContext = {
  lang: 'en',
  ui: UI.en,
  setLang: () => {},
  player: mockPlayer,
  navigate: () => {},
  recordQuiz: () => {},
  toggleSessionTick: () => {},
};

const testDrill: Drill = {
  answers: ['IV', 'V'],
  examples: {
    IV: { bpm: 80, events: [{ at: 0, midis: [43, 47, 50], strum: true, length: 2 }] },
    V: { bpm: 80, events: [{ at: 0, midis: [50, 54, 57], strum: true, length: 2 }] },
  },
  next: () => ({
    answer: 'IV',
    detail: 'G – C – G',
    vars: { other: 'V' },
    sound: { bpm: 80, events: [{ at: 0, midis: [43, 48, 52], strum: true, length: 2 }] },
    compare: {
      bpm: 80,
      events: [
        { at: 0, midis: [50, 54, 57], strum: true, length: 2 },
        { at: 3, midis: [43, 48, 52], strum: true, length: 2 },
      ],
    },
  }),
};

const testCopy: ListenCopy = {
  intro: 'Intro',
  ask: 'Was the middle chord IV or V?',
  answers: { IV: 'IV', V: 'V' },
  right: 'Right: {answer}.',
  wrong: 'That was {answer}: {detail}. Listen: first {other}, then {answer}.',
};

describe('ListenDrill', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('plays preview examples, supports Stop, and shows Compare with comparison order after a wrong answer', () => {
    const container = render(
      <Ctx.Provider value={mockCtx}>
        <ListenDrill drill={testDrill} copy={testCopy} />
      </Ctx.Provider>,
    );

    // Preview buttons before starting
    const ivPreview = [...container.querySelectorAll('button')].find((b) => b.textContent === 'IV')!;
    expect(ivPreview).toBeDefined();
    click(ivPreview);
    expect(mockPlayer.pluck).toHaveBeenCalled();

    // Stop cancels playback
    const stopPreview = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.stop,
    )!;
    expect(stopPreview).toBeDefined();
    mockPlayer.cancel.mockClear();
    click(stopPreview);
    expect(mockPlayer.cancel).toHaveBeenCalledTimes(1);

    // Start round and answer wrong (V instead of IV)
    const startBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.start,
    )!;
    click(startBtn);

    const vAnswer = [...container.querySelectorAll('.answers button')].find(
      (b) => b.textContent === 'V',
    )!;
    click(vAnswer);

    // Feedback fills both {other} and {answer} in exact comparison order
    expect(container.textContent).toContain('That was IV: G – C – G. Listen: first V, then IV.');

    // Compare button lets the learner replay the comparison
    const compareBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.compare,
    )!;
    expect(compareBtn).toBeDefined();
    mockPlayer.pluck.mockClear();
    click(compareBtn);
    expect(mockPlayer.pluck).toHaveBeenCalled();
  });
});
