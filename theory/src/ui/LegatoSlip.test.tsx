import { act, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { parseNote } from '../core/music';
import { UI } from '../i18n';
import { pentatonicBoxGroupings } from '../legato';
import { Ctx, type TheoryContext } from './context';
import { LegatoSlip } from './LegatoSlip';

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
  vi.useRealTimers();
});

function setup() {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'] });
  const plucked: number[] = [];
  const ctx: TheoryContext = {
    lang: 'en',
    ui: UI.en,
    setLang: () => {},
    player: {
      pluck: (midi) => plucked.push(midi),
      mute: () => {},
      click: () => {},
      setEnabled: () => {},
      now: () => 0,
      setLevels: () => {},
      cancel: () => {},
      enabled: true,
    },
    navigate: () => {},
    recordQuiz: () => {},
    toggleSessionTick: () => {},
  };
  const exercise = pentatonicBoxGroupings;
  const level = exercise.levels[0]!;
  const phrase = exercise.phrase({ tonic: parseNote(exercise.keys[0]!), level: 1, direction: level.directions?.[0] ?? 'up', seed: 0 });
  // A constant 0.1 makes the first round clean (rng < the clean chance); no round after a clean one is.
  const container = render(
    <Ctx.Provider value={ctx}>
      <LegatoSlip exercise={exercise} level={level} phrase={phrase} feel="straight" roundKey="test" rng={() => 0.1} />
    </Ctx.Provider>,
  );
  const button = (text: string) => [...container.querySelectorAll('button')].find((b) => b.textContent === text)!;
  const press = (text: string) =>
    act(() => {
      button(text).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
  const run = (ms: number) => act(() => vi.advanceTimersByTime(ms));
  const score = () => container.querySelector('p.muted.small')?.textContent ?? '';
  return { plucked, press, button, run, score };
}

describe('LegatoSlip', () => {
  it('scores a round and after a wrong answer replays the slip, then the clean line', () => {
    const { plucked, press, button, run, score } = setup();

    // The answer opens only after the round was heard.
    expect(button('It was clean').disabled).toBe(true);
    press('Listen');
    run(5000);
    expect(plucked.length).toBeGreaterThan(0);
    expect(button('It was clean').disabled).toBe(false);

    // A clean round answered "clean" is right, and nothing replays.
    press('It was clean');
    expect(score()).toContain('1 of 1 rounds right');
    expect(score()).toContain('1 in a row');
    const afterRight = plucked.length;
    run(5000);
    expect(plucked.length).toBe(afterRight);

    // The next round has a slip: "clean" is wrong, the streak breaks, and both versions play.
    press('Next');
    press('Listen');
    run(5000);
    const beforeAnswer = plucked.length;
    press('It was clean');
    expect(score()).toContain('1 of 2 rounds right');
    expect(score()).toContain('0 in a row');
    run(10000);
    expect(plucked.length).toBeGreaterThan(beforeAnswer);
  });

  it('stops the notes when Stop is pressed', () => {
    const { plucked, press, run } = setup();
    press('Listen');
    run(300);
    press('Stop');
    const afterStop = plucked.length;
    run(5000);
    expect(plucked.length).toBe(afterStop);
  });
});
