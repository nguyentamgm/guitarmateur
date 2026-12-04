import { act, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Arpeggio } from '../arpeggios';
import { iiVIVoiceLeading } from '../arpeggios/ii-v-i-voice-leading';
import { octaveArpeggio, openChordArpeggio } from '../core/fretboard';
import { parseNote } from '../core/music';
import { UI } from '../i18n';
import { guideTones, majorOrMinor, type Session } from '../sessions';
import { ArpeggioPage } from './ArpeggioPage';
import { Ctx, ProgressCtx, SessionTicksCtx, type TheoryContext } from './context';
import { SessionPage } from './SessionPage';
import { isDone } from './sessionProgress';

const mockState = vi.hoisted(() => ({ current: undefined as Arpeggio | undefined }));

vi.mock('../arpeggios', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../arpeggios')>();
  return {
    ...actual,
    get ARPEGGIOS() {
      return mockState.current ? [mockState.current] : actual.ARPEGGIOS;
    },
    findArpeggio: (slug: string) =>
      mockState.current && slug === mockState.current.slug ? mockState.current : undefined,
    arpeggioNeighbours: () => ({}),
  };
});

const sampleG = octaveArpeggio({ root: parseNote('G'), id: 'major' }, { octaves: 2, shape: 'E' })!;
const sampleEm = openChordArpeggio({ root: parseNote('E'), id: 'minor' })!;

const sampleArpeggio: Arpeggio = {
  slug: 'sample-arpeggio',
  group: 'openTriads',
  sessions: ['major-or-minor'],
  patterns: [
    {
      id: 'g-major',
      chord: sampleG.chord,
      formula: ['1', '3', '5'],
      minFret: sampleG.minFret,
      maxFret: sampleG.maxFret,
      notes: sampleG.notes,
      directions: ['up', 'down', 'upDown'],
      starts: ['1', '3', '5'],
      bpm: 80,
    },
    {
      id: 'em-open',
      chord: sampleEm.chord,
      formula: ['1', 'b3', '5'],
      minFret: sampleEm.minFret,
      maxFret: sampleEm.maxFret,
      notes: sampleEm.notes,
      muted: sampleEm.muted,
      directions: ['up', 'down'],
      bpm: 72,
    },
  ],
  backing: {
    in: { tonic: 'G', mode: 'major' },
    bars: [1, 4, 5, 1],
    style: 'strum',
    bpm: 84,
    keys: ['G', 'C'],
  },
  copy: {
    en: {
      title: 'Sample arpeggio',
      summary: 'Sample summary.',
      howItWorks: ['Triad degrees 1, 3 and 5 make the chord frame.'],
      variants: { 'g-major': 'G major', 'em-open': 'Em open' },
      fretboardNote: 'Tap any note on the neck.',
      patternNote: 'Keep the beat steady.',
      backingNote: 'Play over the progression.',
    },
    vi: {
      title: 'Arpeggio mẫu',
      summary: 'Tóm tắt mẫu.',
      howItWorks: ['Ba bậc 1, 3 và 5 tạo khung hợp âm.'],
      variants: { 'g-major': 'G trưởng', 'em-open': 'Em dây buông' },
      fretboardNote: 'Bấm vào từng nốt trên cần đàn.',
      patternNote: 'Giữ nhịp đều.',
      backingNote: 'Chơi trên vòng hợp âm.',
    },
  },
};
mockState.current = sampleArpeggio;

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

const click = (el: Element | null | undefined) =>
  act(() => {
    el?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });

function makeCtx() {
  const plucked: number[] = [];
  const clicks: boolean[] = [];
  const navigated: string[] = [];
  const ctx: TheoryContext = {
    lang: 'en',
    ui: UI.en,
    setLang: () => {},
    player: {
      pluck: (midi) => plucked.push(midi),
      mute: () => {},
      click: (accent = false) => clicks.push(accent),
      setEnabled: () => {},
      now: () => 0,
      setLevels: () => {},
      cancel: () => {},
      enabled: true,
    },
    navigate: (href) => navigated.push(href),
    recordQuiz: () => {},
    toggleSessionTick: () => {},
  };
  return { ctx, plucked, clicks, navigated };
}

describe('ArpeggioPage', () => {
  it('renders all 4 parts, plays fretboard dots, switches direction/start/tempo and stops cleanly', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    const { ctx, plucked } = makeCtx();
    const container = render(
      <Ctx.Provider value={ctx}>
        <ArpeggioPage arpeggio={sampleArpeggio} fromSession="major-or-minor" />
      </Ctx.Provider>,
    );

    // 4 unified sections + back-to-session link
    expect(container.querySelector('#how-it-works')?.textContent).toContain('Triad degrees');
    expect(
      [...container.querySelectorAll('#how-it-works .formula span')].map((s) => s.textContent),
    ).toEqual(['G', '1', '3', '5', 'G · B · D']);
    expect(container.querySelector('#fretboard svg')).not.toBeNull();
    expect(container.querySelector('#pattern svg.tab')).not.toBeNull();
    expect(container.querySelector('#backing .bars')).not.toBeNull();
    expect(
      container.querySelector('a[href="/theory/s/major-or-minor"]')?.textContent,
    ).toContain('Back to session');

    // Fretboard dot click plays its pitch
    click(container.querySelector('#fretboard .dot'));
    expect(plucked).toHaveLength(1);

    // Direction & start-note pickers update the tab sequence
    const tabLabels = () =>
      [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
        el.getAttribute('aria-label'),
      );
    const upLabels = tabLabels();
    expect(upLabels).toHaveLength(7);

    const startThird = [...container.querySelectorAll('#pattern button')].find(
      (b) => b.textContent === '3rd',
    )!;
    click(startThird);
    const fromThird = tabLabels();
    expect(fromThird[0]).toBe('String 5: 2');

    const downBtn = [...container.querySelectorAll('#pattern button')].find(
      (b) => b.textContent === 'Down',
    )!;
    click(downBtn);
    // Down from the 3rd starts on the highest 3rd (B3), not on the top root.
    expect(tabLabels()[0]).toBe('String 3: 4');

    // Start plays notes with the clock, Stop stops playback
    const beforePlay = plucked.length;
    const startBtn = [...container.querySelectorAll('#pattern button')].find(
      (b) => b.textContent === 'Start',
    )!;
    click(startBtn);
    act(() => vi.advanceTimersByTime(1000));
    expect(plucked.length).toBeGreaterThan(beforePlay);

    const stopBtn = [...container.querySelectorAll('#pattern button')].find(
      (b) => b.textContent === 'Stop',
    )!;
    click(stopBtn);
    const afterStop = plucked.length;
    act(() => vi.advanceTimersByTime(2000));
    expect(plucked.length).toBe(afterStop);

    // Part 4 BackingTrack allows switching keys
    expect(container.querySelector('#backing .bars')?.textContent).toContain('G');
    const cKey = [...container.querySelectorAll('#backing button')].find(
      (b) => b.textContent === 'C',
    )!;
    click(cKey);
    expect(container.querySelector('#backing .bars')?.textContent).toContain('C');
    expect(container.querySelector('#backing .bars')?.textContent).toContain('F');
  });

  it('shows optional appendix card in SessionPage play section without affecting isDone()', () => {
    const { ctx } = makeCtx();
    const sessionWithAppendix: Session = {
      ...majorOrMinor,
      appendix: [sampleArpeggio.slug],
    };
    const ticks = {};
    expect(isDone(ticks, sessionWithAppendix.slug, sessionWithAppendix.copy.en.canDo.length)).toBe(
      false,
    );

    const container = render(
      <Ctx.Provider value={ctx}>
        <ProgressCtx.Provider value={{}}>
          <SessionTicksCtx.Provider value={ticks}>
            <SessionPage session={sessionWithAppendix} />
          </SessionTicksCtx.Provider>
        </ProgressCtx.Provider>
      </Ctx.Provider>,
    );

    const appendixCard = container.querySelector('#play .session-appendix');
    expect(appendixCard).not.toBeNull();
    const link = appendixCard?.querySelector(
      'a[href="/theory/arpeggios/sample-arpeggio?from=major-or-minor"]',
    );
    expect(link).not.toBeNull();
    expect(isDone(ticks, sessionWithAppendix.slug, sessionWithAppendix.copy.en.canDo.length)).toBe(
      false,
    );
  });

  it('renders ii–V7–I guide-tone pairs, switches 3rd/♭7 start notes and comping keys, and links from guide-tones session', () => {
    const { ctx } = makeCtx();
    const container = render(
      <Ctx.Provider value={ctx}>
        <ArpeggioPage arpeggio={iiVIVoiceLeading} fromSession="guide-tones" />
      </Ctx.Provider>,
    );

    expect(container.querySelectorAll('#fretboard .guideline')).toHaveLength(2);
    expect(container.querySelectorAll('#fretboard svg .halo')).toHaveLength(4);

    // Each guide dot names the role its mark gives it: F (string 3 fret 10) is ♭7 of G7 going to
    // E, 3 of Cmaj7, though Dm7 also holds F as its ♭3; C → B on string 4 is Dm7 → G7.
    const dotAt = (string: number, fret: number) =>
      [...container.querySelectorAll('#fretboard .dot')]
        .map((el) => el.getAttribute('aria-label') ?? '')
        .find((name) => name.includes(`, fret ${fret}, string ${string},`));
    expect(dotAt(3, 10)).toBe('♭7, fret 10, string 3, ♭7');
    expect(dotAt(3, 9)).toBe('3, fret 9, string 3, target note 3');
    expect(dotAt(4, 10)).toBe('♭7, fret 10, string 4, ♭7');
    expect(dotAt(4, 9)).toBe('3, fret 9, string 4, target note 3');
    const fretboardBtn = (label: string) =>
      [...container.querySelectorAll('#fretboard button')].find((b) => b.textContent === label)!;
    click(fretboardBtn('Notes'));
    expect(dotAt(3, 10)).toBe('F, fret 10, string 3, ♭7');
    expect(dotAt(3, 9)).toBe('E, fret 9, string 3, target note 3');
    click(fretboardBtn('Degrees'));

    const tabLabels = () =>
      [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
        el.getAttribute('aria-label'),
      );
    const fromThird = tabLabels();
    expect(fromThird).toHaveLength(16);
    expect(fromThird[0]).toBe('String 5: 8');

    const startFlat7 = [...container.querySelectorAll('#pattern button')].find(
      (b) => b.textContent === '♭7',
    )!;
    click(startFlat7);
    const fromFlat7 = tabLabels();
    expect(fromFlat7).toHaveLength(16);
    expect(fromFlat7[0]).toBe('String 6: 8');

    const downUp = [...container.querySelectorAll('#pattern button')].find(
      (b) => b.textContent === 'Down → up',
    )!;
    click(downUp);
    expect(tabLabels()[0]).toBe('String 4: 10');

    expect(container.querySelector('#backing .bars')?.textContent).toContain('Dm7');
    const gKey = [...container.querySelectorAll('#backing button')].find(
      (b) => b.textContent === 'G',
    )!;
    click(gKey);
    expect(container.querySelector('#backing .bars')?.textContent).toContain('Am7');
    expect(container.querySelector('#backing .bars')?.textContent).toContain('D7');
    expect(container.querySelector('#backing .bars')?.textContent).toContain('Gmaj7');

    const fKey = [...container.querySelectorAll('#backing button')].find(
      (b) => b.textContent === 'F',
    )!;
    click(fKey);
    expect(container.querySelector('#backing .bars')?.textContent).toContain('Gm7');
    expect(container.querySelector('#backing .bars')?.textContent).toContain('C7');
    expect(container.querySelector('#backing .bars')?.textContent).toContain('Fmaj7');

    const prev = mockState.current;
    mockState.current = iiVIVoiceLeading;
    try {
      const ticks = {};
      const sessionEl = render(
        <Ctx.Provider value={ctx}>
          <ProgressCtx.Provider value={{}}>
            <SessionTicksCtx.Provider value={ticks}>
              <SessionPage session={guideTones} />
            </SessionTicksCtx.Provider>
          </ProgressCtx.Provider>
        </Ctx.Provider>,
      );
      const link = sessionEl.querySelector(
        'a[href="/theory/arpeggios/ii-v-i-voice-leading?from=guide-tones"]',
      );
      expect(link).not.toBeNull();
      expect(isDone(ticks, guideTones.slug, guideTones.copy.en.canDo.length)).toBe(false);
    } finally {
      mockState.current = prev;
    }
  });
});
