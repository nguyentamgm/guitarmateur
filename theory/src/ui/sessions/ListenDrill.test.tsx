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

  it('lets the learner pick a key or All, updates previews, and plays Hear root without answering', () => {
    const nextSpy = vi.fn((_rng, _prev, opts?: { key?: string }) => ({
      answer: 'IV',
      detail: opts?.key === 'D' ? 'D – G – D' : 'G – C – G',
      vars: { other: 'V' },
      sound: { bpm: 80, events: [{ at: 0, midis: [43, 48, 52], strum: true, length: 2 }] },
      hintSound: { bpm: 80, events: [{ at: 0, midis: [opts?.key === 'D' ? 50 : 43], length: 2 }] },
    }));

    const keyedDrill: Drill = {
      answers: ['IV', 'V'],
      keys: ['G', 'D'],
      examplesFor: (key) => ({
        IV: { bpm: 80, events: [{ at: 0, midis: [key === 'D' ? 50 : 43], strum: true, length: 2 }] },
        V: { bpm: 80, events: [{ at: 0, midis: [key === 'D' ? 45 : 50], strum: true, length: 2 }] },
      }),
      next: nextSpy,
    };

    const container = render(
      <Ctx.Provider value={mockCtx}>
        <ListenDrill drill={keyedDrill} copy={testCopy} />
      </Ctx.Provider>,
    );

    // Defaults to first key (G) and switches preview + questions when D is picked
    const dKeyBtn = [...container.querySelectorAll('button')].find((b) => b.textContent === 'D')!;
    click(dKeyBtn);

    mockPlayer.pluck.mockClear();
    const ivPreview = [...container.querySelectorAll('button')].find((b) => b.textContent === 'IV')!;
    click(ivPreview);
    expect(mockPlayer.pluck).toHaveBeenCalledWith(50, expect.any(Number), expect.any(Number), undefined);

    const startBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.start,
    )!;
    click(startBtn);
    expect(nextSpy).toHaveBeenLastCalledWith(expect.any(Function), undefined, { key: 'D' });

    // Hear root plays the single root note without locking answer buttons
    mockPlayer.pluck.mockClear();
    const hearRootBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.hearRoot,
    )!;
    click(hearRootBtn);
    expect(mockPlayer.pluck).toHaveBeenCalledTimes(1);
    expect(mockPlayer.pluck).toHaveBeenCalledWith(50, expect.any(Number), expect.any(Number), undefined);
    const ivAnswer = [...container.querySelectorAll('.answers button')].find(
      (b) => b.textContent === 'IV',
    ) as HTMLButtonElement;
    expect(ivAnswer.disabled).toBe(false);

    // Switching to All resets the round and passes undefined options to drill.next
    const allKeyBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.allKeys,
    )!;
    click(allKeyBtn);
    const startAllBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.start,
    )!;
    click(startAllBtn);
    expect(nextSpy).toHaveBeenLastCalledWith(expect.any(Function), undefined, undefined);
  });
});
