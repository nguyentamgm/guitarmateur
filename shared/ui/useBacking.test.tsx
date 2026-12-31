import { act, createElement, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Player } from '../core/audio';
import { parseNote } from '../core/music';
import { useBacking, useStrumLoop } from './useBacking';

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

function makePlayer() {
  const pluck = vi.fn();
  const player: Player = {
    pluck,
    mute: vi.fn(),
    click: vi.fn(),
    cancel: vi.fn(),
    setEnabled: vi.fn(),
    enabled: true,
    now: () => 0,
    setLevels: vi.fn(),
  };
  return { player, pluck };
}

const G_CHORD = { root: parseNote('G'), id: 'major' as const };
const G_MIDIS = [43, 47, 50, 55, 59, 67];

describe('useBacking and useStrumLoop mix level', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('plays standalone useStrumLoop on the note channel at full level, while useBacking stays softer on backing', () => {
    const loopPlayer = makePlayer();
    function LoopHarness() {
      const seq = useStrumLoop(
        loopPlayer.player,
        [{ chord: G_CHORD, notes: G_MIDIS.map((midi) => ({ midi })) }],
        92,
      );
      return createElement('button', { type: 'button', onClick: seq.toggle }, 'play');
    }

    const c1 = render(createElement(LoopHarness));
    act(() => c1.querySelector('button')!.click());

    const loopBeat1 = loopPlayer.pluck.mock.calls.slice(0, G_MIDIS.length);
    expect(loopBeat1).toHaveLength(G_MIDIS.length);
    expect(loopBeat1.every((call) => call[5] === 'note')).toBe(true);
    expect(loopBeat1[0]![4]).toBe(1);
    expect(loopBeat1[1]![4]).toBeCloseTo(0.82, 5);

    const backingPlayer = makePlayer();
    function BackingHarness() {
      const seq = useBacking(backingPlayer.player, [{ chord: G_CHORD, midis: G_MIDIS }], 'strum', 92);
      return createElement('button', { type: 'button', onClick: seq.toggle }, 'play');
    }

    const c2 = render(createElement(BackingHarness));
    act(() => c2.querySelector('button')!.click());

    const backingBeat1 = backingPlayer.pluck.mock.calls.slice(0, G_MIDIS.length);
    expect(backingBeat1).toHaveLength(G_MIDIS.length);
    expect(backingBeat1.every((call) => call[5] === 'backing')).toBe(true);
    expect(backingBeat1[0]![4]).toBeCloseTo(1 / Math.sqrt(3), 5);
  });
});
