import { act, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { UI } from '../../i18n';
import { Ctx, type TheoryContext } from '../context';
import { StrumAlong, type StrumAlongBlock } from './StrumAlong';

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

const blockWithCountIn: StrumAlongBlock = {
  kind: 'strumAlong',
  key: 'pattern',
  in: { tonic: 'G', mode: 'major' },
  bars: [1, 4, 5, 1],
  bpm: 120,
  pattern: 'D-D-D-DU',
  countIn: true,
};

describe('StrumAlong', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('plays count-in clicks before bar 1, then highlights bar 1 and the eighth-note strum slots', () => {
    const container = render(
      <Ctx.Provider value={mockCtx}>
        <StrumAlong block={blockWithCountIn} />
      </Ctx.Provider>,
    );

    // Idle shows the 8-slot strum pattern with ghost strums on slots 1, 3, 5
    const slots = [...container.querySelectorAll('.strum-slot')];
    expect(slots).toHaveLength(8);
    expect(slots[1]!.classList.contains('is-ghost')).toBe(true);
    expect(slots[7]!.classList.contains('is-ghost')).toBe(false);

    const playBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.play,
    )!;
    click(playBtn);

    // During count-in (1 bar = 2.0s at 120 BPM): clicks only, no strums yet, no active bar
    expect(mockPlayer.click).toHaveBeenCalled();
    expect(mockPlayer.pluck).not.toHaveBeenCalled();
    expect(container.querySelector('.bar.on')).toBeNull();
    expect(container.textContent).toContain(UI.en.session.countIn);

    // After 1-bar count-in (2.0s), bar 1 starts and plays G chord
    act(() => vi.advanceTimersByTime(2150));
    expect(mockPlayer.pluck).toHaveBeenCalled();
    expect(container.querySelector('.bar.on text.deg')?.textContent).toBe('I');
    expect(container.querySelector('.strum-slot.is-active')).not.toBeNull();

    // Stop cuts audio and stops scheduling further notes
    const stopBtn = [...container.querySelectorAll('button')].find(
      (b) => b.textContent === UI.en.session.stop,
    )!;
    mockPlayer.cancel.mockClear();
    mockPlayer.pluck.mockClear();
    mockPlayer.click.mockClear();
    click(stopBtn);
    expect(mockPlayer.cancel).toHaveBeenCalledTimes(1);

    act(() => vi.advanceTimersByTime(5000));
    expect(mockPlayer.pluck).not.toHaveBeenCalled();
    expect(mockPlayer.click).not.toHaveBeenCalled();
  });
});
