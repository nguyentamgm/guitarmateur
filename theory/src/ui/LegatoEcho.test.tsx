import { act, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { parseNote } from '../core/music';
import { UI } from '../i18n';
import { pentatonicBoxGroupings } from '../legato';
import { Ctx, type TheoryContext } from './context';
import { LegatoEcho } from './LegatoEcho';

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
  const container = render(
    <Ctx.Provider value={ctx}>
      <LegatoEcho exercise={exercise} level={level} phrase={phrase} feel="straight" roundKey="test" rng={() => 0.1} />
    </Ctx.Provider>,
  );
  const press = (text: string) =>
    act(() => {
      [...container.querySelectorAll('button')].find((b) => b.textContent === text)!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
  /** Taps the tab notes by column, as the learner would. */
  const tap = (...columns: number[]) => {
    for (const c of columns) {
      act(() => {
        container.querySelectorAll('g.tabnum')[c]!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      });
    }
  };
  const run = (ms: number) => act(() => vi.advanceTimersByTime(ms));
  const score = () => container.querySelector('p.muted.small')?.textContent ?? '';
  const columns = container.querySelectorAll('g.tabnum').length;
  return { plucked, press, tap, run, score, columns };
}

describe('LegatoEcho', () => {
  it('scores a round echoed in order, and ignores taps before the model was heard', () => {
    const { plucked, press, tap, run, score, columns } = setup();
    expect(columns).toBeGreaterThan(2);

    // Before Listen a tap only plucks its note: nothing counts.
    tap(...Array.from({ length: columns }, (_, c) => c));
    expect(score()).toBe('');

    press('Listen');
    run(5000);
    expect(plucked.length).toBeGreaterThan(columns);
    tap(...Array.from({ length: columns }, (_, c) => c));
    expect(score()).toContain('1 of 1 rounds right');
    expect(score()).toContain('1 in a row');
  });

  it('replays the model after a wrong note, keeps the notes already right, and a finish after a miss is not right', () => {
    const { plucked, press, tap, run, score, columns } = setup();
    press('Listen');
    run(5000);

    // Two notes right, then a wrong one (the first note again).
    tap(0, 1, 0);
    const afterTap = plucked.length;
    expect(score()).toBe('');
    run(5000);
    expect(plucked.length).toBeGreaterThan(afterTap);

    // The echo goes on from the note that was wrong: only the rest is tapped, not the notes already right.
    tap(...Array.from({ length: columns - 2 }, (_, c) => c + 2));
    expect(score()).toContain('0 of 1 rounds right');
    expect(score()).toContain('0 in a row');
  });
});
