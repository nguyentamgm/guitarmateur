import { act, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { UI } from '../../i18n';
import type { ChangeTapCopy } from '../../sessions/types';
import { Ctx, type TheoryContext } from '../context';
import { ChangeTap, type ChangeTapBlock } from './ChangeTap';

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

const testCopy: ChangeTapCopy = {
  intro: 'Intro text',
  ask: 'Tap when the chord changes',
  result: 'You caught {caught} of {total} chord changes. Extra taps: {extra}.',
};

const testBlock: ChangeTapBlock = {
  kind: 'changeTap',
  key: 'test',
  in: { tonic: 'G', mode: 'major' },
  keys: ['G', 'D', 'A'],
  pool: [1, 4, 5],
  holds: [2],
  bars: 8,
  bpm: 120,
};

describe('ChangeTap', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders start button and ? bars initially', () => {
    const container = render(
      <Ctx.Provider value={mockCtx}>
        <ChangeTap block={testBlock} copy={testCopy} />
      </Ctx.Provider>,
    );

    const startBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.start,
    );
    expect(startBtn).toBeDefined();

    const symTexts = [...container.querySelectorAll('.sym')].map((el) => el.textContent);
    expect(symTexts.length).toBe(8);
    expect(symTexts.every((t) => t === '?')).toBe(true);
  });

  it('counts in, hides bar cursor while tapping (click or Space), marks extra taps, and replays the exact round', () => {
    const container = render(
      <Ctx.Provider value={mockCtx}>
        <ChangeTap block={testBlock} copy={testCopy} />
      </Ctx.Provider>,
    );

    const startBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.start,
    )!;
    click(startBtn);

    // During count-in (1 bar = 2.0s at 120 BPM): clicks only, no chord plucks yet, tap disabled
    expect(mockPlayer.click).toHaveBeenCalled();
    expect(mockPlayer.pluck).not.toHaveBeenCalled();
    const countInBtn = container.querySelector('button.change-tap-btn') as HTMLButtonElement;
    expect(countInBtn.disabled).toBe(true);
    expect(container.querySelector('.bar.on')).toBeNull();

    // Advance past 1-bar count-in (2.0s) into bar 1
    act(() => vi.advanceTimersByTime(2150));
    expect(mockPlayer.pluck).toHaveBeenCalled();
    const tapBtn = container.querySelector('button.change-tap-btn') as HTMLButtonElement;
    expect(tapBtn.disabled).toBe(false);
    expect(tapBtn.textContent).toBe(testCopy.ask);
    // Bar cursor stays hidden during the live test so the learner uses their ear
    expect(container.querySelector('.bar.on')).toBeNull();

    // Accidental extra tap in bar 1 (should later show '+' mark on bar 1)
    click(tapBtn);

    // Tap near bar 3 change (beat 8 = 4.0s from bar 1) using Space key
    act(() => vi.advanceTimersByTime(3950));
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', bubbles: true }));
    });

    // Tap near bar 5 change (beat 16 = 8.0s from bar 1) using click
    act(() => vi.advanceTimersByTime(4000));
    click(tapBtn);

    // Let the remaining bars finish
    act(() => vi.advanceTimersByTime(10000));

    // Finished: both "Play again" and "Another round" buttons appear
    const playAgainBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.playAgain,
    );
    const againBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.again,
    );
    expect(playAgainBtn).toBeDefined();
    expect(againBtn).toBeDefined();

    // Bars now reveal real Roman numerals and symbols
    const revealedSyms = [...container.querySelectorAll('.sym')].map((el) => el.textContent);
    expect(revealedSyms.some((t) => t === '?')).toBe(false);

    // Extra tap on bar 1 is marked '+' on the grid
    const firstBarMark = container.querySelector('.bar:first-child .mark');
    expect(firstBarMark?.lastChild?.textContent).toBe('+');
    expect(firstBarMark?.querySelector('title')?.textContent).toBe(UI.en.session.changeExtra);

    // Clicking Play again replays the same bars and lights up the active bar cursor
    click(playAgainBtn!);
    act(() => vi.advanceTimersByTime(100));
    expect(container.querySelector('.bar.on')).not.toBeNull();
    expect([...container.querySelectorAll('.sym')].map((el) => el.textContent)).toEqual(
      revealedSyms,
    );

    // Stopping replay keeps the revealed results
    const stopReplayBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.stop,
    )!;
    click(stopReplayBtn);
    expect([...container.querySelectorAll('.sym')].map((el) => el.textContent)).toEqual(
      revealedSyms,
    );

    // Clicking Another round starts a fresh round
    const nextAgainBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.again,
    )!;
    click(nextAgainBtn);
    expect(container.querySelector('button.change-tap-btn')).not.toBeNull();
  });

  it('stops playback mid-round without scoring and lets the learner start again', () => {
    const container = render(
      <Ctx.Provider value={mockCtx}>
        <ChangeTap block={testBlock} copy={testCopy} />
      </Ctx.Provider>,
    );

    const startBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.start,
    )!;
    click(startBtn);

    act(() => vi.advanceTimersByTime(2500));
    const stopBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.stop,
    );
    expect(stopBtn).toBeDefined();

    mockPlayer.cancel.mockClear();
    mockPlayer.pluck.mockClear();
    mockPlayer.click.mockClear();

    click(stopBtn!);

    expect(mockPlayer.cancel).toHaveBeenCalledTimes(1);

    // Advance past the rest of the 8 bars: no further sound is scheduled
    act(() => vi.advanceTimersByTime(20000));
    expect(mockPlayer.pluck).not.toHaveBeenCalled();
    expect(mockPlayer.click).not.toHaveBeenCalled();

    // Start button returns, bars stay hidden, and no score is shown
    const startAgainBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.start,
    );
    expect(startAgainBtn).toBeDefined();
    expect([...container.querySelectorAll('.sym')].every((el) => el.textContent === '?')).toBe(
      true,
    );
    expect(container.querySelector('.caption')).toBeNull();

    // Clicking Start begins a fresh round
    click(startAgainBtn!);
    expect(container.querySelector('button.change-tap-btn')).not.toBeNull();
  });
});
