import { act, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Arpeggio } from '../arpeggios';
import { dom7OneOctave } from '../arpeggios/dom7-one-octave';
import { iiVIVoiceLeading } from '../arpeggios/ii-v-i-voice-leading';
import { octaveArpeggio, openChordArpeggio } from '../core/fretboard';
import { parseNote } from '../core/music';
import { UI } from '../i18n';
import { ArpeggioPage } from './ArpeggioPage';
import { Ctx, type TheoryContext } from './context';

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
    keys: ['G', 'C', 'Em'],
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
    expect(container.querySelectorAll('#fretboard .dot.target')).toHaveLength(0);

    // Choosing the 3rd lights both 3rds (B) on the neck and starts the run on the lowest one
    const startThird = [...container.querySelectorAll('#pattern button')].find(
      (b) => b.textContent === '3rd',
    )!;
    click(startThird);
    expect(container.querySelectorAll('#fretboard .dot.target')).toHaveLength(2);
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

    // Part 4 BackingTrack switches keys, including a minor key label in a major-key lesson
    const backingKey = (label: string) =>
      [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
    expect(container.querySelector('#backing .bars')?.textContent).toContain('G');
    click(backingKey('C'));
    expect(container.querySelector('#backing .bars')?.textContent).toContain('C');
    expect(container.querySelector('#backing .bars')?.textContent).toContain('F');
    click(backingKey('Em'));
    expect(container.querySelector('#backing .bars')?.textContent).toContain('Am');
  });

  it('renders ii–V7–I guide-tone pairs with their role labels and switches 3rd/♭7 start notes and directions', () => {
    const { ctx } = makeCtx();
    const container = render(
      <Ctx.Provider value={ctx}>
        <ArpeggioPage arpeggio={iiVIVoiceLeading} fromSession="guide-tones" />
      </Ctx.Provider>,
    );

    expect(container.querySelectorAll('#fretboard .guideline')).toHaveLength(2);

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
    expect(tabLabels()[0]).toBe('String 6: 8');

    const downUp = [...container.querySelectorAll('#pattern button')].find(
      (b) => b.textContent === 'Down → up',
    )!;
    click(downUp);
    expect(tabLabels()[0]).toBe('String 4: 10');
  });

  it('ii–V–I: every variant, Start note and direction begins on the first chord’s chosen degree, on tab, sound and neck', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    const { ctx, plucked } = makeCtx();
    const container = render(
      <Ctx.Provider value={ctx}>
        <ArpeggioPage arpeggio={iiVIVoiceLeading} />
      </Ctx.Provider>,
    );
    const btn = (scope: string, match: (text: string) => boolean) =>
      [...container.querySelectorAll(`${scope} button`)].find((b) => match(b.textContent ?? ''))!;

    // Chord tones spelled in C major, as the lesson shows them: pitch class of each chord's 3rd and ♭7.
    const TONES: Record<string, { '3rd': number; '♭7': number }> = {
      Dm7: { '3rd': 5, '♭7': 0 }, // F, C
      G7: { '3rd': 11, '♭7': 5 }, // B, F
    };
    const OPEN = [0, 64, 59, 55, 50, 45, 40]; // open-string MIDI by string number
    const midiOfTab = (label: string) => {
      const [, s, f] = /String (\d): (\d+)/.exec(label)!;
      return OPEN[Number(s)]! + Number(f);
    };
    const dots = () =>
      [...container.querySelectorAll('#fretboard .dot')].map((el) => {
        const aria = el.getAttribute('aria-label') ?? '';
        const [, label, fret, string, mark] =
          /^(.*?), fret (\d+), string (\d+)(?:, (.*))?$/.exec(aria) ?? [];
        return {
          label,
          fret: Number(fret),
          string: Number(string),
          mark: mark ?? '',
          lit: el.classList.contains('target'),
        };
      });

    const variants = ['ii – V7 – I', 'ii7 → V7', 'V7 → Imaj7'];
    const issues: string[] = [];
    for (const variantPrefix of variants) {
      for (const startLabel of ['3rd', '♭7'] as const) {
        for (const dirLabel of ['Up → down', 'Down → up']) {
          const variantBtn = btn('#fretboard', (t) => t.startsWith(variantPrefix));
          click(variantBtn);
          click(btn('#pattern', (t) => t === startLabel));
          click(btn('#pattern', (t) => t === dirLabel));
          // The first chord comes from the variant's label (e.g. "Dm7 → G7"), not the lesson code.
          const chordName = /[A-G](?:maj7|m7|7)/.exec(variantBtn.textContent ?? '')![0];
          const want = TONES[chordName]![startLabel];
          const row = `${variantPrefix} · ${startLabel} · ${dirLabel} (first chord ${chordName})`;

          const tab = [...container.querySelectorAll('#pattern .tabnum')].map(
            (el) => el.getAttribute('aria-label') ?? '',
          );
          const tabMidi = midiOfTab(tab[0]!);
          if (tabMidi % 12 !== want) {
            issues.push(`${row}: tab starts on ${tab[0]} (pc ${tabMidi % 12}), want pc ${want}`);
          }
          const rising = midiOfTab(tab[1]!) > tabMidi;
          if (rising !== (dirLabel === 'Up → down')) {
            issues.push(`${row}: first bar moves ${rising ? 'up' : 'down'} (${tab[0]} → ${tab[1]})`);
          }

          const before = plucked.length;
          click(btn('#pattern', (t) => t === 'Start'));
          act(() => vi.advanceTimersByTime(200));
          click(btn('#pattern', (t) => t === 'Stop'));
          const heard = plucked[before];
          if (heard !== tabMidi) {
            issues.push(`${row}: first pluck ${heard ?? 'none'} ≠ tab MIDI ${tabMidi}`);
          }

          const [, s, f] = /String (\d): (\d+)/.exec(tab[0]!)!;
          const all = dots();
          const first = all.find((d) => d.string === Number(s) && d.fret === Number(f));
          if (!first) {
            issues.push(`${row}: no neck dot at ${tab[0]}`);
          } else if (!first.lit) {
            issues.push(
              `${row}: Start note ${tab[0]} (label ${first.label}, mark "${first.mark}") is not lit`,
            );
          }
          // Start and a guide-tone target share one amber "target" tone, so when the first note is
          // also a guide target the page cannot show Start apart from it; only "lit" is checked.
          // Guide endpoints keep the role of their change, whatever the Start and first chord.
          for (const d of all) {
            // The aria tail is "[target note] [mark]"; a ♭7 or 3 mark is the note's role there.
            const role = d.mark.replace(/^target note ?/, '');
            if ((role === '♭7' || role === '3') && d.label !== role) {
              issues.push(
                `${row}: guide dot string ${d.string} fret ${d.fret} labelled ${d.label}, role ${role}`,
              );
            }
          }
        }
      }
    }
    expect(issues).toEqual([]);

    // Both meanings on one dot: flow, Start on 3rd, Down → up opens on F (Dm7's ♭3), which is lit as
    // the start note yet keeps its ♭7 label and mark as G7's outgoing guide tone.
    click(btn('#fretboard', (t) => t.startsWith('ii – V7 – I')));
    click(btn('#pattern', (t) => t === '3rd'));
    click(btn('#pattern', (t) => t === 'Down → up'));
    expect(container.querySelector('#pattern .tabnum')?.getAttribute('aria-label')).toBe(
      'String 3: 10',
    );
    expect(
      container
        .querySelector('#fretboard .dot[aria-label*="fret 10, string 3,"]')
        ?.getAttribute('aria-label'),
    ).toBe('♭7, fret 10, string 3, target note ♭7');
  });

  it('keeps the Shuffle swing and the beat click in step across the loop seams of an odd-length phrase', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    // Record when each sound is heard: the call time on the page clock plus the delay it asks for.
    const heard = () => performance.now() / 1000;
    const plucks: { at: number; length: number }[] = [];
    const ticks: { at: number; accent: boolean }[] = [];
    const base = makeCtx().ctx;
    const ctx: TheoryContext = {
      ...base,
      player: {
        ...base.player,
        pluck: (_midi: number, delay = 0, length = 0) => {
          plucks.push({ at: heard() + delay, length });
        },
        click: (accent = false, delay = 0) => {
          ticks.push({ at: heard() + delay, accent });
        },
      },
    };
    const container = render(
      <Ctx.Provider value={ctx}>
        <ArpeggioPage arpeggio={dom7OneOctave} />
      </Ctx.Provider>,
    );
    const patternBtn = (label: string) =>
      [...container.querySelectorAll('#pattern button')].find((b) => b.textContent === label)!;

    // A7 one octave, Up: 1 – 3 – 5 – ♭7 – 1 is five eighth notes, so the loop is 2½ beats long.
    const phrase = container.querySelectorAll('#pattern .tabnum').length;
    expect(phrase % 2).toBe(1);
    const beat = 60 / dom7OneOctave.patterns[0]!.bpm;

    click(patternBtn('Shuffle'));
    click(patternBtn('Start'));
    act(() => vi.advanceTimersByTime(20_000));
    click(patternBtn('Stop'));

    // Three passes of the phrase cross two loop seams; the beats under them are 8 clicks.
    const notes = plucks.slice(0, phrase * 3);
    const clicks = ticks.slice(0, Math.ceil(notes.length / 2));
    expect(notes).toHaveLength(phrase * 3);
    expect(clicks).toHaveLength(Math.ceil(notes.length / 2));
    const inBeats = (sec: number) => Number((sec / beat).toFixed(3)) + 0; // + 0 turns -0 into 0

    // The click keeps one steady beat, accented every fourth beat (4/4), through every seam.
    expect(clicks.slice(1).map((c, i) => inBeats(c.at - clicks[i]!.at))).toEqual(
      clicks.slice(1).map(() => 1),
    );
    expect(clicks.map((c) => c.accent)).toEqual(clicks.map((_, i) => i % 4 === 0));

    // Shuffle: the eighths go long – short (2/3 + 1/3 of a beat) without a break at a seam,
    // each note stops before the next one, and every on-beat note sounds with its click.
    const longShort = (i: number) => (i % 2 === 0 ? 0.667 : 0.333);
    expect(notes.slice(1).map((n, i) => inBeats(n.at - notes[i]!.at))).toEqual(
      notes.slice(1).map((_, i) => longShort(i)),
    );
    notes.slice(0, -1).forEach((n, i) => {
      expect(n.length, `note ${i + 1} rings into note ${i + 2}`).toBeLessThan(notes[i + 1]!.at - n.at);
    });
    clicks.forEach((c, k) => expect(inBeats(notes[2 * k]!.at - c.at), `beat ${k + 1}`).toBe(0));
  });
});
