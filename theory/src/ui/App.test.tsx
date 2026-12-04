import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import type { Player } from '../core/audio';
import { LANG_STORAGE_KEY } from '../i18n';
import { LESSONS, barre, blues, pentatonicMap } from '../lessons';
import { backingWindow, earQuestion, earWindow, encodeTake, recordNote } from '../lessons/solo';
import { PARTS, SESSIONS, SONGS, majorOrMinor } from '../sessions';
import { parseNote } from '../core/music';
import { TAKE_STORAGE_KEY } from './savedTake';
import { App } from './App';
import { DONE_AFTER, PROGRESS_STORAGE_KEY, QUIZZES, recordAnswer } from './progress';
import { SESSIONS_STORAGE_KEY } from './sessionProgress';

function fakePlayer() {
  const plucked: number[] = [];
  const plucks: { midi: number; delay?: number; length?: number }[] = [];
  const clicks: boolean[] = [];
  let enabled = true;
  const player: Player = {
    pluck: (midi, delay, length) => {
      if (enabled) {
        plucked.push(midi);
        plucks.push({ midi, delay, length });
      }
    },
    mute: (midi) => {
      if (enabled) plucked.push(midi);
    },
    click: (accent = false) => {
      if (enabled) clicks.push(accent);
    },
    setEnabled: (on) => {
      enabled = on;
    },
    now: () => 0,
    setLevels: () => {},
    cancel: () => {},
    get enabled() {
      return enabled;
    },
  };
  return { player, plucked, plucks, clicks };
}

/** Fret of a natural note on string 6 or 5, computed independently of the lesson code. */
function naturalHomeFret(name: string, string: 6 | 5): number {
  const pcOf: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const open = string === 6 ? 4 : 9;
  return (pcOf[name]! - open + 12) % 12;
}

let container: HTMLDivElement;
let root: Root;

function render(path: string, player = fakePlayer().player) {
  window.history.replaceState(null, '', path);
  act(() => root.render(<App player={player} />));
}
const text = () => container.textContent ?? '';
const button = (label: string) =>
  [...container.querySelectorAll('button')].find(
    (b) => b.textContent === label || b.getAttribute('aria-label') === label,
  )!;
const click = (el: Element) =>
  act(() => el.dispatchEvent(new MouseEvent('click', { bubbles: true, button: 0 })));

beforeEach(() => {
  localStorage.clear();
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

/** A Practice link's language and share state, read back as the practice app does. */
function payload(a: Element) {
  const url = new URL(a.getAttribute('href')!, 'https://x.test');
  return {
    lang: url.searchParams.get('lang'),
    state: JSON.parse(decodeURIComponent(atob(url.searchParams.get('s')!.slice(3)))),
  };
}

describe('Theory app', () => {
  it('opens the library in English by default', () => {
    render('/theory/library');
    expect(text()).toContain('Reference: all lessons');
    expect(text()).toContain(pentatonicMap.copy.en.title);
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe('Reference: all lessons · Guitarmateur Theory');
  });

  it('opens /theory/concepts#chord-tone with the same anchor in EN and VI', () => {
    render('/theory/concepts#chord-tone');
    expect(text()).toContain('Concepts');
    expect(container.querySelector('#chord-tone')).not.toBeNull();
    expect(container.querySelector('#chord-tone')?.textContent).toContain('Chord tone');
    click(container.querySelector('button[lang="vi"]')!);
    expect(text()).toContain('Các khái niệm');
    expect(container.querySelector('#chord-tone')).not.toBeNull();
    expect(container.querySelector('#chord-tone')?.textContent).toContain('Nốt của hợp âm');
  });

  it('links session concepts to /theory/concepts#<id> and related sessions', () => {
    render('/theory/s/first-song');
    const chordToneLink = container.querySelector('a[href="/theory/concepts#chord-tone"]');
    const reviewBeatLink = container.querySelector('a[href="/theory/s/beat-and-bar"]');
    const practice28Link = container.querySelector('a[href="/theory/s/chord-tones-in-the-box"]');
    expect(chordToneLink).not.toBeNull();
    expect(reviewBeatLink?.textContent).toContain('Session 2');
    expect(practice28Link?.textContent).toContain('Session 28');

    click(chordToneLink!);
    expect(window.location.pathname).toBe('/theory/concepts');
    expect(window.location.hash).toBe('#chord-tone');
    expect(container.querySelector('#chord-tone')).not.toBeNull();
  });

  it('switches to Vietnamese and remembers it', () => {
    render('/theory');
    click(container.querySelector('button[lang="vi"]')!);
    expect(text()).toContain('Chơi bài hát bằng tai, rồi chơi lead');
    expect(document.documentElement.lang).toBe('vi');
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('vi');
  });

  it("opens in a link's ?lang= for the visit, without saving it, and takes it off the address", () => {
    localStorage.setItem(LANG_STORAGE_KEY, 'en');
    render('/theory/pentatonic-map?lang=vi#boxes');
    expect(document.documentElement.lang).toBe('vi');
    expect(text()).toContain(pentatonicMap.copy.vi.title);
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('en');
    expect(window.location.search).toBe('');
    expect(window.location.hash).toBe('#boxes');
  });

  it('follows a language changed in the practice app in another tab', () => {
    render('/theory');
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { key: LANG_STORAGE_KEY }));
    });
    expect(document.documentElement.lang).toBe('vi');
  });

  // Order, links and the language radios are SiteHeader's (shared/ui/SiteHeader.test.tsx); here,
  // Theory's part: which section is current, and the labels in the page language.
  it('marks a lesson as Theory in the shared header, and translates the header', () => {
    render('/theory/fretboard');
    const header = container.querySelector('header.topbar')!;
    expect(header.querySelector('nav a[aria-current="page"]')!.textContent).toBe('Theory');
    click(container.querySelector('button[lang="vi"]')!);
    expect([...header.querySelectorAll('nav a')].map((a) => a.textContent)).toEqual([
      'Luyện tập',
      'Luyện tai',
      'Lý thuyết',
      'Kiểm tra',
    ]);
  });

  it('highlights Tests in the header on the review page', () => {
    render('/theory/review');
    expect(container.querySelector('header nav a[aria-current="page"]')!.textContent).toBe('Tests');
  });

  it('tells a screen reader when playback starts and stops, in one polite region for the page', () => {
    render('/theory/blues');
    const status = container.querySelectorAll('[role="status"]');
    expect(status).toHaveLength(1);
    expect(status[0]!.className).toBe('sr-only');
    expect(status[0]!.textContent).toBe('Stopped');
    const play = (id: string) =>
      [...container.querySelectorAll(`section#${id} button`)].find(
        (b) => b.textContent === 'Play' || b.textContent === 'Stop',
      )!;
    click(play('twelveBar'));
    expect(status[0]!.textContent).toBe('Playing');
    // Starting another backing stops the first: still playing, nothing to tell.
    click(play('shuffle'));
    expect(play('twelveBar').textContent).toBe('Play');
    expect(status[0]!.textContent).toBe('Playing');
    click(play('shuffle'));
    expect(status[0]!.textContent).toBe('Stopped');
    click(container.querySelector('button[lang="vi"]')!);
    expect(status[0]!.textContent).toBe('Đã dừng');
  });

  it('lists the lessons in order, the fretboard first', () => {
    render('/theory/library');
    const cards = [...container.querySelectorAll('a.lesson-card')].map((a) =>
      a.getAttribute('href'),
    );
    expect(cards).toEqual(LESSONS.map((l) => `/theory/${l.slug}`));
    expect(cards[0]).toBe('/theory/fretboard');
  });

  it('navigates from the library to the lesson without a reload', () => {
    render('/theory/library');
    click(container.querySelector('a.lesson-card[href="/theory/pentatonic-map"]')!);
    expect(window.location.pathname).toBe('/theory/pentatonic-map');
    expect(container.querySelectorAll('section.step')).toHaveLength(pentatonicMap.steps.length + 1);
    expect(document.title).toBe(`${pentatonicMap.copy.en.title} · Guitarmateur Theory`);
  });

  // Every scene mounts and draws. Translations are checked for parity in lessons.test.ts, and
  // switching the page's language in 'switches to Vietnamese and remembers it'.
  it.each(LESSONS.map((l) => [l.slug, l] as const))('%s renders a drawn scene for every step', (slug, lesson) => {
    render(`/theory/${slug}`);
    for (const s of lesson.steps) {
      expect(container.querySelector(`section#${s.id} h2`)?.textContent).toContain(lesson.copy.en.steps[s.id]!.title);
      expect(container.querySelector(`section#${s.id} svg`), s.id).not.toBeNull();
    }
  });

  it('plays the note you click', () => {
    const { player, plucked } = fakePlayer();
    render('/theory/pentatonic-map', player);
    // Step 1, first pair: string 6 at fret 5 is A2 = MIDI 45.
    const first = container.querySelector('section#grid .dot')!;
    click(first);
    expect(plucked).toEqual([45]);
  });

  it('moves box 1 to C when C is picked in the finder', () => {
    render('/theory/pentatonic-map');
    const finder = container.querySelector('section#keys .finder')!;
    click([...finder.querySelectorAll('button')].find((b) => b.textContent?.startsWith('C'))!);
    expect(container.querySelector('section#keys .caption')!.textContent).toBe(
      'C minor: root on string 6 at fret 8; the shape slid +3 frets',
    );
  });

  it('links each box, key and root scene to Practice, set up and in the same language', () => {
    render('/theory/pentatonic-map');
    const boxes = container.querySelector('section#boxes')!;
    click([...boxes.querySelectorAll('button')].find((b) => b.textContent === '3')!);
    const link = boxes.querySelector('a.trainer')!;
    expect(link.textContent).toBe('Practise licks in Practice, over Am7–Dm7 →');
    expect(payload(link).state).toMatchObject({
      key: { scaleId: 'minorPentatonic' },
      positions: [2],
    });
    expect(payload(link).lang).toBe('en');
    expect(container.querySelector('section#keys a.trainer')).not.toBeNull();
    // Same notes, other root: C major pentatonic over C and F.
    const home = container.querySelector('section#home')!;
    click([...home.querySelectorAll('button')].find((b) => b.textContent === 'C major')!);
    expect(home.querySelector('a.trainer')!.textContent).toBe(
      'Practise licks in Practice, over C–F →',
    );
    expect(payload(home.querySelector('a.trainer')!).state.key).toEqual({
      tonic: { letter: 'C', alter: 0 },
      scaleId: 'majorPentatonic',
    });

    click(container.querySelector('button[lang="vi"]')!);
    expect(link.textContent).toBe('Tập lick trong app Luyện tập, trên Am7–Dm7 →');
    expect(payload(link).lang).toBe('vi');
  });

  it("swings Practice for the soloing lesson's shuffle backing, not for a straight one", () => {
    render('/theory/solo');
    const scene = container.querySelector('section#scale')!;
    expect(payload(scene.querySelector('a.trainer')!).state).toMatchObject({
      key: { scaleId: 'blues' },
      swingEnabled: true,
    });
    click([...scene.querySelectorAll('button')].find((b) => b.textContent?.startsWith('Rock'))!);
    expect(payload(scene.querySelector('a.trainer')!).state).toMatchObject({
      key: { scaleId: 'minorPentatonic' },
      swingEnabled: false,
    });
  });

  it('links the 12-bar blues to Practice: the minor blues scale, the form, swing on', () => {
    render('/theory/blues');
    const blues = container.querySelector('section#twelveBar a.trainer')!;
    expect(payload(blues).state).toMatchObject({
      key: { scaleId: 'blues' },
      swingEnabled: true,
      tempoBpm: 84,
    });
    expect(payload(blues).state.progression).toHaveLength(7);
  });

  describe('end of a lesson', () => {
    const nav = () => container.querySelector('nav.lesson-nav')!;
    const card = (dir: 'prev' | 'next') => nav().querySelector(`a.lesson-nav-card.${dir}`);

    it('the first lesson has no previous link; its next is the second lesson', () => {
      render(`/theory/${LESSONS[0]!.slug}`);
      expect(card('prev')).toBeNull();
      expect(card('next')!.getAttribute('href')).toBe(`/theory/${LESSONS[1]!.slug}`);
      expect(card('next')!.textContent).toBe(`Next lesson →${LESSONS[1]!.copy.en.title}`);
    });

    it('a middle lesson links to the lessons before and after it, in its language', () => {
      localStorage.setItem(LANG_STORAGE_KEY, 'vi');
      render(`/theory/${LESSONS[2]!.slug}`);
      expect(card('prev')!.getAttribute('href')).toBe(`/theory/${LESSONS[1]!.slug}`);
      expect(card('prev')!.textContent).toBe(`← Bài trước${LESSONS[1]!.copy.vi.title}`);
      expect(card('next')!.getAttribute('href')).toBe(`/theory/${LESSONS[3]!.slug}`);
      expect(card('next')!.textContent).toBe(`Bài tiếp theo →${LESSONS[3]!.copy.vi.title}`);
    });

    it('the last lesson has no next lesson and goes on to review', () => {
      const last = LESSONS.at(-1)!;
      render(`/theory/${last.slug}`);
      expect(card('prev')!.getAttribute('href')).toBe(`/theory/${LESSONS.at(-2)!.slug}`);
      expect(card('next')!.getAttribute('href')).toBe('/theory/review');
      expect(card('next')!.textContent).toBe('TestsWhich quiz to do next →');
    });

    it('navigates to the next lesson without a reload', () => {
      render(`/theory/${LESSONS[0]!.slug}`);
      click(card('next')!);
      expect(window.location.pathname).toBe(`/theory/${LESSONS[1]!.slug}`);
      expect(document.title).toBe(`${LESSONS[1]!.copy.en.title} · Guitarmateur Theory`);
    });

    it('has no Practice link when the lesson has no Practice key', () => {
      expect(LESSONS[0]!.practice).toBeUndefined();
      render(`/theory/${LESSONS[0]!.slug}`);
      expect(nav().querySelector('a.trainer')).toBeNull();
    });

    it("opens Practice on the lesson's key and chords", () => {
      localStorage.setItem(LANG_STORAGE_KEY, 'vi');
      render('/theory/blues');
      const link = nav().querySelector('a.trainer')!;
      expect(link.textContent).toBe('Tập lick của bài này trong app Luyện tập →');
      expect(payload(link).lang).toBe('vi');
      expect(payload(link).state).toMatchObject({
        key: { tonic: { letter: 'A', alter: 0 }, scaleId: 'blues' },
        swingEnabled: true,
        tempoBpm: 84,
      });
      expect(payload(link).state.progression).toHaveLength(7);
    });

    it('opens Practice over a vamp when the lesson has no chords of its own', () => {
      render('/theory/pentatonic');
      // No chords of its own: the A minor vamp (Am7, Dm7), from box 1.
      expect(payload(nav().querySelector('a.trainer')!).state).toMatchObject({
        key: { scaleId: 'minorPentatonic' },
        positions: [0],
      });
      expect(payload(nav().querySelector('a.trainer')!).state.progression).toHaveLength(2);
    });
  });

  it('plays an open string and names it (fretboard, step 1)', () => {
    const { player, plucked } = fakePlayer();
    render('/theory/fretboard', player);
    click(container.querySelector('section#strings .dot[aria-label*="fret 0, string 5"]')!);
    expect(plucked).toEqual([45]);
    expect(container.querySelector('section#strings .caption')!.textContent).toBe('String 5: A');
  });

  it('lights the neck dot of a tab number, and the tab number of a dot', () => {
    const { player, plucked } = fakePlayer();
    render('/theory/fretboard', player);
    const section = container.querySelector('section#tab')!;
    const tabNum = section.querySelector('.tabnum[aria-label="String 4: 7"]')!;
    click(tabNum);
    expect(plucked).toEqual([57]);
    expect(section.querySelector('.dot.hit[aria-label^="7, fret 7, string 4"]')).not.toBeNull();
    expect(section.querySelector('.caption')!.textContent).toBe('String 4, fret 7');
    click(section.querySelector('.dot[aria-label^="0, fret 0, string 5"]')!);
    expect(section.querySelector('.tabnum.on')!.getAttribute('aria-label')).toBe('String 5: 0');
    expect(section.querySelector('.caption')!.textContent).toBe('String 5, open (0)');
  });

  it('shows octave links for the picked note', () => {
    render('/theory/fretboard');
    const section = container.querySelector('section#octaves')!;
    expect(section.querySelector('.caption')!.textContent).toBe(
      'A: 8 places on the first 15 frets',
    );
    click([...section.querySelectorAll('button')].find((b) => b.textContent === 'E')!);
    expect(section.querySelector('.caption')!.textContent).toBe(
      'E: 9 places on the first 15 frets',
    );
    expect(section.querySelectorAll('.olink.b').length).toBeGreaterThan(0);
  });

  it('marks the home-note quiz: wrong string, wrong fret, then right', () => {
    render('/theory/fretboard');
    const section = container.querySelector('section#home')!;
    const q = /^Find ([A-G]) on string ([56])$/.exec(
      section.querySelector('.question')!.textContent!,
    )!;
    const [name, string] = [q[1]!, Number(q[2]) as 6 | 5];
    const other = string === 6 ? 5 : 6;
    const homeFret = naturalHomeFret(name, string);
    const caption = () => section.querySelector('.caption')!.textContent;
    const dot = (s: number, f: number) =>
      section.querySelector(`.dot[aria-label*="fret ${f}, string ${s}"]`)!;

    click(dot(other, 1));
    expect(caption()).toBe(`Right idea, wrong string: look on string ${string}.`);
    click(dot(string, homeFret <= 10 ? homeFret + 2 : homeFret - 2));
    expect(caption()).toMatch(/^Fret \d+ is /);
    click(dot(string, homeFret));
    expect(caption()).toBe(`Yes: ${name} on string ${string} is at fret ${homeFret}.`);
    expect(section.textContent).toContain('First try: 0 of 1');
    click(button('Next note'));
    expect(caption()).toBe('');
    // A miss counts even when the question is skipped.
    const next = /^Find [A-G] on string ([56])$/.exec(
      section.querySelector('.question')!.textContent!,
    )!;
    click(dot(Number(next[1]) === 6 ? 5 : 6, 1));
    click(button('Next note'));
    expect(section.textContent).toContain('First try: 0 of 2');
    // Both settled questions are stored for the review page.
    expect(JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY)!)['fretboard-root']).toMatchObject(
      { right: 0, total: 2 },
    );
  });

  it('asks sharps and flats once the quiz is switched to all 12', () => {
    render('/theory/fretboard');
    const section = container.querySelector('section#home')!;
    const question = () => section.querySelector('.question')!.textContent!;
    click(button('All 12 (♯/♭)'));
    const asked = new Set<string>();
    for (let i = 0; i < 60; i++) {
      expect(question()).toMatch(/^Find [A-G][♯♭]? on string [56]$/);
      asked.add(question());
      click(button('Next note'));
    }
    expect([...asked].some((q) => /[♯♭]/.test(q))).toBe(true);
  });

  describe('major scale', () => {
    const chip = (section: Element, label: string) =>
      [...section.querySelectorAll('button.chip')].find((b) => b.textContent === label)!;

    it('doubles the letter A when F major spells its fourth A♯', () => {
      render('/theory/major-scale');
      const section = container.querySelector('section#spelling')!;
      const caption = () => section.querySelector('.caption')!.textContent;
      expect(caption()).toBe('Each letter once: F G A B♭ C D E');
      click(chip(section, 'A♯'));
      expect(caption()).toBe(
        'A♯ uses the letter A twice and leaves B out. That is why F major has B♭.',
      );
      expect(section.querySelector('.letters .twice')!.textContent).toBe('AA A♯');
      expect(section.querySelector('.letters .empty')!.textContent).toBe('B');
    });

    it('names a clicked interval, both ways at 6 semitones, and lowers major to minor', () => {
      const { player, plucked } = fakePlayer();
      render('/theory/major-scale', player);
      const section = container.querySelector('section#intervals')!;
      const caption = () => section.querySelector('.caption')!.textContent;
      // Home C is string 5 fret 3; string 4 fret 2 is E, fret 4 is F♯/G♭.
      click(section.querySelector('.dot[aria-label*="fret 2, string 4"]')!);
      expect(caption()).toBe('C → E: major 3rd, 4 semitones');
      click(button('Lower ½ step'));
      expect(caption()).toBe('C → E♭: minor 3rd, 3 semitones');
      click(section.querySelector('.dot[aria-label*="fret 4, string 4"]')!);
      expect(caption()).toBe('C → F♯ / G♭: augmented 4th or diminished 5th, 6 semitones');
      expect(plucked).toEqual([52, 51, 54]);
    });

    it('shifts a stamp one fret right across G→B', () => {
      render('/theory/major-scale');
      const section = container.querySelector('section#shapes')!;
      const lines = () => [...section.querySelectorAll('p.caption')].map((p) => p.textContent);
      expect(lines()[0]).toBe('major 3rd, 5/3 → 4/2: next string up, fret shift −1');
      click(section.querySelector('.dot[aria-label*="fret 5, string 3"]')!);
      expect(lines()).toEqual([
        'major 3rd, 3/5 → 2/5: next string up, fret shift 0',
        'Crosses G→B: the upper note sits one fret further right.',
      ]);
    });
  });

  describe('rhythm', () => {
    beforeEach(() => {
      vi.useFakeTimers({
        toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
      });
    });
    afterEach(() => {
      vi.useRealTimers();
    });
    const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

    it('ticks four beats per bar with beat 1 accented, and stops', () => {
      const { player, clicks } = fakePlayer();
      render('/theory/rhythm', player);
      const section = container.querySelector('section#beat')!;
      click(button('Start'));
      // 80 BPM = 750 ms a beat: one bar and a little more, so beat 1 of bar 2 is heard too.
      advance(3000);
      expect(clicks.slice(0, 5)).toEqual([true, false, false, false, true]);
      expect(section.querySelector('.caption')!.textContent).toMatch(/^Beat [1-4] of 4$/);
      click(button('Stop'));
      const heard = clicks.length;
      advance(3000);
      expect(clicks.length).toBe(heard);
      expect(section.querySelector('.caption')!.textContent).toBe(
        'Press start and tap your foot on every beat. Beat 1 has the higher click.',
      );
    });

    it('plays one clock at a time: starting a scene stops the one playing', () => {
      render('/theory/rhythm');
      const startIn = (id: string) => click(container.querySelector(`section#${id} button.btn`)!);
      startIn('beat');
      advance(100);
      expect(container.querySelector('section#beat button.btn')!.textContent).toBe('Stop');
      startIn('counting');
      advance(100);
      expect(container.querySelector('section#beat button.btn')!.textContent).toBe('Start');
      expect(container.querySelector('section#counting button.btn')!.textContent).toBe('Stop');
    });

    it('names a leftover rest turned into a note by its own length', () => {
      render('/theory/rhythm');
      const section = container.querySelector('section#lengths')!;
      click([...section.querySelectorAll('.chip')].find((b) => b.textContent === 'Dotted half')!);
      const blocks = () => [...section.querySelectorAll('.block')];
      click(blocks()[1]!);
      expect(blocks().map((b) => b.getAttribute('aria-label'))).toEqual([
        'Dotted half note (beats: 3)',
        'Quarter note (beats: 1)',
      ]);
    });

    it('turns a note into a rest, which then stays silent', () => {
      const { player, plucked } = fakePlayer();
      render('/theory/rhythm', player);
      const section = container.querySelector('section#lengths')!;
      expect(section.querySelector('.caption')!.textContent).toBe(
        'Quarter: beats per note 1 · notes per bar 4',
      );
      const blocks = () => [...section.querySelectorAll('.block')];
      click(blocks()[1]!);
      click(blocks()[3]!);
      expect(blocks().map((b) => b.classList.contains('rest'))).toEqual([false, true, false, true]);
      click(section.querySelector('button.btn')!);
      // 80 BPM: one bar is 3 s. Two quarter notes sound in it.
      advance(2900);
      expect(plucked).toEqual([57, 57]);
    });

    it('labels the count under the grid in the chosen language', () => {
      localStorage.setItem(LANG_STORAGE_KEY, 'vi');
      render('/theory/rhythm');
      const words = [...container.querySelectorAll('section#counting .word')].map(
        (w) => w.textContent,
      );
      expect(words).toEqual(['1', 'và', '2', 'và', '3', 'và', '4', 'và']);
    });

    it('makes a custom strum pattern by clicking cells', () => {
      render('/theory/rhythm');
      const section = container.querySelector('section#strum')!;
      expect(section.querySelector('.caption')!.textContent).toBe('Pattern: D-DU-UDU');
      click(section.querySelectorAll('.block')[1]!);
      expect(section.querySelector('.caption')!.textContent).toBe('Pattern: DUDU-UDU');
      expect(section.querySelector('.chip[aria-checked="true"]')!.textContent).toBe('Your own');
    });
  });

  describe('solo take (K7.6)', () => {
    beforeEach(() => {
      vi.useFakeTimers({
        toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
      });
    });
    afterEach(() => {
      vi.useRealTimers();
    });
    const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

    it('records clicks over one pass, marks each bar by its first note, and plays the take back', () => {
      const { player, plucked } = fakePlayer();
      render('/theory/solo', player);
      const section = container.querySelector('section#record')!;
      const inSection = (label: string) =>
        [...section.querySelectorAll('button')].find((b) => b.textContent === label)!;
      const caption = () => section.querySelector('.caption')!.textContent;
      click(inSection('Pop I–V–vi–IV')); // G, D, Em, C at 92 BPM: a bar is about 2.6 s
      click(inSection('Record'));
      advance(300);
      expect(caption()).toBe('Recording · bar 1, G. Click notes on the box.');
      // Bar 1: the G chord's root, labelled 1.
      const root = [...section.querySelectorAll('.dot')].find(
        (d) => d.querySelector('text')?.textContent === '1',
      )!;
      click(root);
      advance(2220);
      // E is tapped 149ms before D, nearer to its downbeat than to G's final eighth.
      expect(caption()).toBe('Recording · bar 1, G. Click notes on the box.');
      click(section.querySelector('[aria-label*="fret 2, string 4"]')!);
      advance(9000);
      expect(caption()).toBe('1 of 2 bars landed on a chord tone · 1 of 2 notes were chord tones.');
      // The finished pass is kept in this browser.
      expect(localStorage.getItem(TAKE_STORAGE_KEY)).toMatch(/^1\.pop\.G\.92\..+_8-4-2$/);
      expect(
        [...section.querySelectorAll('.bars .mark')].map((m) => m.lastChild!.textContent),
      ).toEqual(['✓ 1', '✗']);
      expect(
        section.querySelector('[aria-label="Your take, with the count each note starts on"]'),
      ).not.toBeNull();
      expect(inSection('Clear')).toBeDefined();

      // Bar 2's crossed first note, moved to the nearest D chord tone.
      click(inSection('Fixed landings'));
      expect(
        [...section.querySelectorAll('.bars .mark')].map((m) => m.lastChild!.textContent),
      ).toEqual(['✓ 1', expect.stringMatching(/^✓ /)]);
      expect(caption()).toBe(
        '2 of 2 bars landed on a chord tone · 2 of 2 notes were chord tones. Landings moved to the nearest chord tone (1). Hear both and compare.',
      );
      click(inSection('Your take'));
      expect(caption()).toBe('1 of 2 bars landed on a chord tone · 1 of 2 notes were chord tones.');

      const before = plucked.length;
      click(inSection('Hear it back'));
      advance(11000);
      expect(plucked.length).toBeGreaterThan(before);
      expect(caption()).toBe('1 of 2 bars landed on a chord tone · 1 of 2 notes were chord tones.');
    });
  });

  describe('saved and shared takes', () => {
    const box = backingWindow('pop', parseNote('G'));
    const code = encodeTake({
      id: 'pop',
      tonic: parseNote('G'),
      bpm: 92,
      take: recordNote([], box.notes[4]!, 0),
    });

    it('opens a shared link on its backing and take, without touching your own saved take', () => {
      const mine = encodeTake({
        id: 'blues',
        tonic: parseNote('A'),
        bpm: 84,
        take: recordNote([], backingWindow('blues', parseNote('A')).notes[2]!, 0),
      });
      localStorage.setItem(TAKE_STORAGE_KEY, mine);
      render(`/theory/solo?take=${encodeURIComponent(code)}#record`);
      expect(localStorage.getItem(TAKE_STORAGE_KEY)).toBe(mine);
      expect(window.location.search).toBe('');
      expect(window.location.hash).toBe('#record');
      const section = container.querySelector('section#record')!;
      expect(section.querySelector('.caption')!.textContent).toBe(
        'A shared take. Press Hear it back to hear it over its backing.',
      );
      expect(
        [...section.querySelectorAll('button')].some((b) => b.textContent === 'Hear it back'),
      ).toBe(true);
      expect(section.querySelector('[aria-checked="true"]')!.textContent).toBe('Pop I–V–vi–IV');
    });

    it('brings back the last take, and forgets it when cleared', () => {
      localStorage.setItem(TAKE_STORAGE_KEY, code);
      render('/theory/solo');
      const section = container.querySelector('section#record')!;
      expect(section.querySelector('.caption')!.textContent).toBe(
        'Your last take is back. Press Hear it back, or Record a new one.',
      );
      click([...section.querySelectorAll('button')].find((b) => b.textContent === 'Clear')!);
      expect(localStorage.getItem(TAKE_STORAGE_KEY)).toBe('');
    });
  });

  describe('library progress', () => {
    const status = (slug: string) => {
      const card = container.querySelector(`a.lesson-card[href="/theory/${slug}"]`)!;
      return card.querySelector('.lesson-status')?.textContent ?? null;
    };

    it('shows each quiz lesson as not started, in progress or done, from stored progress', () => {
      const now = Date.now();
      let p = recordAnswer({}, 'blues-bend', false, now);
      for (let i = 0; i < DONE_AFTER; i++) p = recordAnswer(p, 'barre-find', true, now);
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(p));
      render('/theory/library');
      expect(status('fretboard')).toBe('Quiz not started');
      expect(status('blues')).toBe('Quiz in progress');
      expect(status('barre')).toBe('Quiz done');
      expect(status('rhythm')).toBeNull();
      expect(container.querySelectorAll('.lesson-status')).toHaveLength(QUIZZES.length);
      // A space keeps the title and the status apart in the link's name.
      expect(
        container.querySelector('a.lesson-card[href="/theory/blues"] .lesson-title')!.textContent,
      ).toBe(`${blues.copy.en.title} Quiz in progress`);

      click(container.querySelector('button[lang="vi"]')!);
      expect(status('fretboard')).toBe('Chưa làm bài đố');
      expect(status('blues')).toBe('Đang làm bài đố');
      expect(status('barre')).toBe('Đã xong bài đố');
    });
  });

  describe('review', () => {
    it('lists every quiz as not tried yet, in curriculum order', () => {
      render('/theory/review');
      const cards = [...container.querySelectorAll('.review-card')];
      expect(cards).toHaveLength(QUIZZES.length);
      expect(cards[0]!.textContent).toContain('Do this next');
      expect(cards[1]!.textContent).toContain('Not tried yet');
      expect(cards[0]!.querySelector('a')!.getAttribute('href')).toBe('/theory/fretboard#home');
      expect(document.title).toBe('Review · Guitarmateur Theory');
    });

    it('puts a weak quiz first and shows its stored score', () => {
      const now = Date.now();
      let p = {};
      for (const q of QUIZZES) p = recordAnswer(p, q.id, true, now);
      p = recordAnswer(recordAnswer(p, 'barre-find', false, now), 'barre-find', false, now);
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(p));
      render('/theory/review');
      const first = container.querySelector('.review-card')!;
      expect(first.textContent).toContain(barre.copy.en.steps.find.title);
      expect(first.textContent).toContain('33% right in the last 3 · best streak 1');
      expect(first.textContent).toContain('Last practised today');
    });

    it('counts a song skipped without an answer as a miss', () => {
      render('/theory/pentatonic');
      const section = container.querySelector('section#choose')!;
      click([...section.querySelectorAll('button')].find((b) => b.textContent === 'Next song')!);
      expect(section.textContent).toContain('0 of 1');
      expect(
        JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY)!)['pentatonic-shape'],
      ).toMatchObject({ right: 0, total: 1 });
    });

    it('records the ear quiz: a wrong note says which way, then the idea is found', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0.5);
      const q = earQuestion(earWindow(), () => 0.5);
      render('/theory/solo');
      vi.restoreAllMocks();
      const section = container.querySelector('section#ear')!;
      const dot = (n: { string: number; fret: number }) =>
        section.querySelector(`.dot[aria-label*="fret ${n.fret}, string ${n.string}"]`)!;
      const caption = () => section.querySelector('.caption')!.textContent;
      expect(caption()).toBe(`1 of ${q.length} notes found.`);
      // The given first note only plays again: it is not an answer.
      click(dot(q[0]!));
      expect(caption()).toBe(`1 of ${q.length} notes found.`);
      const wrong = earWindow().notes.find((n) => n.midi !== q[1]!.midi)!;
      click(dot(wrong));
      expect(caption()).toBe(
        `Not ${wrong.name}: the next note is ${wrong.midi < q[1]!.midi ? 'higher' : 'lower'}.`,
      );
      for (const n of q.slice(1)) click(dot(n));
      expect(caption()).toMatch(/^Found it: /);
      expect(JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY)!)['solo-ear']).toMatchObject({
        right: 0,
        total: 1,
      });
    });

    it('is reachable from the header and the path', () => {
      render('/theory');
      const links = [...container.querySelectorAll('a')].filter(
        (a) => a.getAttribute('href') === '/theory/review',
      );
      expect(links).toHaveLength(2);
      click(links[1]!);
      expect(window.location.pathname).toBe('/theory/review');
      expect(text()).toContain('Each quiz in the lessons keeps its score');
    });
  });

  it('remembers a drill tempo across visits', () => {
    render('/theory/three-per-string');
    const slider = container.querySelector(
      'section#triplets input[type="range"]',
    ) as HTMLInputElement;
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(slider, '84');
      slider.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(container.querySelector('section#triplets')!.textContent).toContain('84 BPM');
    act(() => root.unmount());
    root = createRoot(container);
    render('/theory/three-per-string');
    expect(
      (container.querySelector('section#triplets input[type="range"]') as HTMLInputElement).value,
    ).toBe('84');
  });

  it('shows the path page with a notice for an unknown lesson', () => {
    render('/theory/nope');
    expect(text()).toContain('There is no lesson at “/theory/nope”');
    expect(text()).toContain('Play songs by ear, then play lead');
  });

  it('shows the path title and links to session 1, navigating client-side', () => {
    render('/theory');
    expect(text()).toContain('Play songs by ear, then play lead');
    const startLink = container.querySelector('a[href="/theory/s/major-or-minor"]')!;
    expect(startLink).not.toBeNull();
    click(startLink);
    expect(window.location.pathname).toBe('/theory/s/major-or-minor');
    expect(text()).toContain('Happy or sad: major and minor');
    expect(document.title).toBe('Happy or sad: major and minor · Guitarmateur Theory');
  });

  it('shows the four part headings on a session page', () => {
    render('/theory/s/major-or-minor');
    const headings = PARTS.map((p) => container.querySelector(`section#${p} h2`)!.textContent);
    expect(headings).toEqual(['Listen', 'Understand', 'Play', 'Challenge']);
  });

  it('shows the path page with the notice for an unknown session', () => {
    render('/theory/s/nope');
    expect(text()).toContain('There is no lesson at “/theory/s/nope”');
    expect(text()).toContain('Play songs by ear, then play lead');
  });

  it('lists the 13 lessons on /theory/library', () => {
    render('/theory/library');
    const cards = container.querySelectorAll('a.lesson-card');
    expect(cards).toHaveLength(13);
  });

  it('walks through session check, completion ticks, and path page done status', () => {
    render('/theory/s/major-or-minor');

    // 1. Answer check question wrong, then right (why text shows in both)
    const check = container.querySelector('section#check')!;
    const q1 = majorOrMinor.copy.en.check[0]!;
    const wrongOpt = [...check.querySelectorAll('button')].find(
      (b) => b.textContent === q1.options[0],
    )!;
    click(wrongOpt);
    expect(check.textContent).toContain('Not quite.');
    expect(check.textContent).toContain(q1.why);

    const rightOpt = [...check.querySelectorAll('button')].find(
      (b) => b.textContent === q1.options[1],
    )!;
    click(rightOpt);
    expect(check.textContent).toContain('Right.');
    expect(check.textContent).toContain(q1.why);

    // 2. Tick every "I can do this" box and see the done message
    const done = container.querySelector('section#done')!;
    const boxes = done.querySelectorAll('input[type="checkbox"]');
    expect(boxes).toHaveLength(majorOrMinor.copy.en.canDo.length);

    click(boxes[0]!);
    expect(done.textContent).not.toContain('Session complete.');

    click(boxes[1]!);
    expect(done.textContent).toContain('Session complete.');

    // 3. Back on /theory: the session card says done
    const backLink = container.querySelector('a.back[href="/theory"]')!;
    click(backLink);
    expect(window.location.pathname).toBe('/theory');
    const card = container.querySelector('a.lesson-card[href="/theory/s/major-or-minor"]')!;
    expect(card.querySelector('.lesson-status.done')?.textContent).toBe('Done');

    // 4. Reload app with same storage: still done
    act(() => root.unmount());
    root = createRoot(container);
    render('/theory');
    const reloaded = container.querySelector('a.lesson-card[href="/theory/s/major-or-minor"]')!;
    expect(reloaded.querySelector('.lesson-status.done')?.textContent).toBe('Done');

    // 5. Untick: undone
    click(container.querySelector('a.lesson-card[href="/theory/s/major-or-minor"]')!);
    expect(window.location.pathname).toBe('/theory/s/major-or-minor');
    const boxesToUntick = container.querySelectorAll('section#done input[type="checkbox"]');
    click(boxesToUntick[1]!);
    expect(container.querySelector('section#done')!.textContent).not.toContain('Session complete.');

    click(container.querySelector('a.back[href="/theory"]')!);
    const undoneCard = container.querySelector('a.lesson-card[href="/theory/s/major-or-minor"]')!;
    expect(undoneCard.querySelector('.lesson-status.done')).toBeNull();

    // 6. Another tab updates storage: first tab follows
    localStorage.setItem(
      SESSIONS_STORAGE_KEY,
      JSON.stringify({ v: 1, ticks: { 'major-or-minor': [0, 1] } }),
    );
    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { key: SESSIONS_STORAGE_KEY }));
    });
    const syncedCard = container.querySelector('a.lesson-card[href="/theory/s/major-or-minor"]')!;
    expect(syncedCard.querySelector('.lesson-status.done')?.textContent).toBe('Done');
  });

  it('follows the session progress flow in Vietnamese', () => {
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/major-or-minor');

    const check = container.querySelector('section#check')!;
    const q1 = majorOrMinor.copy.vi.check[0]!;
    click([...check.querySelectorAll('button')].find((b) => b.textContent === q1.options[0])!);
    expect(check.textContent).toContain('Chưa đúng.');
    expect(check.textContent).toContain(q1.why);

    click([...check.querySelectorAll('button')].find((b) => b.textContent === q1.options[1])!);
    expect(check.textContent).toContain('Đúng.');
    expect(check.textContent).toContain(q1.why);

    const done = container.querySelector('section#done')!;
    const boxes = done.querySelectorAll('input[type="checkbox"]');
    click(boxes[0]!);
    expect(done.textContent).not.toContain('Đã hoàn thành buổi học.');
    click(boxes[1]!);
    expect(done.textContent).toContain('Đã hoàn thành buổi học.');

    click(container.querySelector('a.back[href="/theory"]')!);
    const card = container.querySelector('a.lesson-card[href="/theory/s/major-or-minor"]')!;
    expect(card.querySelector('.lesson-status.done')?.textContent).toBe('Đã xong');
  });

  it('plays sound in the listen drill, answers a question, and advances to the next question', () => {
    const randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0);
    const { player, plucked } = fakePlayer();

    render('/theory/s/major-or-minor', player);

    const listenSection = container.querySelector('section#listen')!;
    const startBtn = [...listenSection.querySelectorAll('button')].find(
      (b) => b.textContent === 'Start',
    )!;
    expect(startBtn).toBeDefined();

    click(startBtn);
    expect(plucked.length).toBeGreaterThan(0);
    const firstPluckCount = plucked.length;

    // Answer "Happy" (major)
    const happyBtn = [...listenSection.querySelectorAll('button')].find(
      (b) => b.textContent === 'Happy',
    )!;
    expect(happyBtn).toBeDefined();
    click(happyBtn);

    expect(listenSection.textContent).toContain('Right.');
    expect(listenSection.textContent).toContain('D');

    // Click Next
    const nextBtn = [...listenSection.querySelectorAll('button')].find(
      (b) => b.textContent === 'Next',
    )!;
    expect(nextBtn).toBeDefined();
    click(nextBtn);

    expect(plucked.length).toBeGreaterThan(firstPluckCount);
    randomSpy.mockRestore();
  });

  it('lets user choose strum speed in session 1 settings bar, affects playbacks, and remembers the choice', () => {
    const { player, plucked, plucks } = fakePlayer();
    render('/theory/s/major-or-minor', player);

    const settingsBar = container.querySelector('.session-settings-bar')!;
    expect(settingsBar).toBeDefined();

    const slowChip = [...settingsBar.querySelectorAll('[role="radio"]')].find(
      (b) => b.textContent === 'Slow',
    )!;
    expect(slowChip).toBeDefined();
    click(slowChip);
    expect(localStorage.getItem('theory.strumSpeed')).toBe('slow');

    // 1. Listen drill uses slow speed
    const listenSection = container.querySelector('section#listen')!;
    const startBtn = [...listenSection.querySelectorAll('button')].find(
      (b) => b.textContent === 'Start',
    )!;
    click(startBtn);

    expect(listenSection.textContent).toContain('Listening…');
    expect(plucked.length).toBeGreaterThan(0);

    // Switching speed on the bar during active question triggers replay
    const prevCount = plucked.length;
    const fastChip = [...settingsBar.querySelectorAll('[role="radio"]')].find(
      (b) => b.textContent === 'Fast',
    )!;
    click(fastChip);
    expect(plucked.length).toBeGreaterThan(prevCount);
    expect(localStorage.getItem('theory.strumSpeed')).toBe('fast');

    // 2. Play section (ChordCards) uses the speed from settings bar
    const playSection = container.querySelector('section#play')!;
    const strumBtn = [...playSection.querySelectorAll('button')].find(
      (b) => b.textContent === 'Strum',
    )!;
    expect(strumBtn).toBeDefined();

    // Click slow and strum chord card
    click(slowChip);
    const countBeforeStrum = plucks.length;
    click(strumBtn);
    const slowStrumPlucks = plucks.slice(countBeforeStrum);
    expect(slowStrumPlucks.length).toBe(6); // Em has 6 strings
    // Second note delay minus first note delay should be ~0.08s
    expect(slowStrumPlucks[1]!.delay! - slowStrumPlucks[0]!.delay!).toBeCloseTo(0.08, 3);
  });

  it('plays clicks and strums in session 2 strum-along and stops', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, clicks, plucked } = fakePlayer();
      render('/theory/s/beat-and-bar', player);

      const playSection = container.querySelector('section#play')!;
      const playBtn = [...playSection.querySelectorAll('button')].find(
        (b) => b.textContent === 'Play',
      )!;
      expect(playBtn).toBeDefined();

      click(playBtn);
      act(() => vi.advanceTimersByTime(2500));

      // The player received an accented click and plucks
      expect(clicks).toContain(true);
      expect(plucked.length).toBeGreaterThan(0);

      // Stop stops it
      const stopBtn = [...playSection.querySelectorAll('button')].find(
        (b) => b.textContent === 'Stop',
      )!;
      expect(stopBtn).toBeDefined();
      click(stopBtn);

      const clicksCount = clicks.length;
      const plucksCount = plucked.length;
      act(() => vi.advanceTimersByTime(3000));
      expect(clicks.length).toBe(clicksCount);
      expect(plucked.length).toBe(plucksCount);
    } finally {
      vi.useRealTimers();
    }
  });

  it('plays changeTap in session 6 and honours slow strum speed widening string gap', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/chord-changes', player);

      const settingsBar = container.querySelector('.session-settings-bar')!;
      expect(settingsBar).not.toBeNull();
      const slowChip = [...settingsBar.querySelectorAll('[role="radio"]')].find(
        (b) => b.textContent === 'Slow',
      )!;
      expect(slowChip).toBeDefined();
      click(slowChip);

      const listenSection = container.querySelector('section#listen')!;
      const startBtn = [...listenSection.querySelectorAll('button')].find(
        (b) => b.textContent === 'Start',
      )!;
      expect(startBtn).toBeDefined();
      click(startBtn);

      // At step 0, ChangeTap plays chord strum with slow speed (spread = 0.08)
      expect(plucks.length).toBeGreaterThanOrEqual(6);
      const firstStrum = plucks.slice(0, 6);
      expect(firstStrum[1]!.delay! - firstStrum[0]!.delay!).toBeCloseTo(0.08, 3);
    } finally {
      vi.useRealTimers();
    }
  });

  it('plays song bench in session 8 and honours slow strum speed widening string gap', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/first-song', player);

      const settingsBar = container.querySelector('.session-settings-bar')!;
      expect(settingsBar).not.toBeNull();
      const slowChip = [...settingsBar.querySelectorAll('[role="radio"]')].find(
        (b) => b.textContent === 'Slow',
      )!;
      expect(slowChip).toBeDefined();
      click(slowChip);

      const listenSection = container.querySelector('section#listen')!;
      const playBtn = [...listenSection.querySelectorAll('button')].find(
        (b) => b.textContent === 'Play',
      )!;
      expect(playBtn).toBeDefined();
      click(playBtn);

      // At step 0, SongBench plays a melody pluck and a chord strum with slow speed (spread = 0.08)
      expect(plucks.length).toBeGreaterThanOrEqual(7);
      const chordPlucks = plucks.slice(1, 7);
      expect(chordPlucks[1]!.delay! - chordPlucks[0]!.delay!).toBeCloseTo(0.08, 3);
    } finally {
      vi.useRealTimers();
    }
  });

  it('lists the stage A sessions on the path page and navigates to session 2', () => {
    render('/theory');
    const paths = container.querySelectorAll('main > section.contents');
    expect([...paths].map((path) => path.querySelector('h2')?.textContent)).toEqual([
      'Path 1 · Play songs by ear', 'Path 2 · Lead guitar',
    ]);
    expect(paths[1]!.querySelectorAll('h3')).toHaveLength(4);
    for (const stage of paths[1]!.querySelectorAll('section')) {
      if (!stage.querySelector('a.lesson-card')) expect(stage.textContent).toContain('Coming soon.');
    }
    const stageA = paths[0]!.querySelector('section');
    expect(stageA).not.toBeNull();
    const links = [...stageA!.querySelectorAll('a.lesson-card')].map((a) => a.getAttribute('href'));
    expect(links).toEqual([
      '/theory/s/major-or-minor',
      '/theory/s/beat-and-bar',
      '/theory/s/find-the-root',
      '/theory/s/melody-by-ear',
    ]);

    const s2Link = container.querySelector('a[href="/theory/s/beat-and-bar"]')!;
    click(s2Link);
    expect(window.location.pathname).toBe('/theory/s/beat-and-bar');
    expect(text()).toContain('Beat and bar');
    expect(document.title).toBe('Beat and bar · Guitarmateur Theory');
  });

  it('renders session 2 top to bottom in English and Vietnamese', () => {
    // English
    render('/theory/s/beat-and-bar');
    expect(text()).toContain('Beat and bar');
    expect(text()).toContain('Goal');
    expect(text()).toContain('You will need');
    expect(text()).toContain('From the last session');
    expect(container.querySelector('.session-recap a.back[href="/theory/s/major-or-minor"]')?.textContent).toBe(
      '← Back to previous session',
    );
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();

    // Vietnamese
    act(() => root.unmount());
    root = createRoot(container);
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/beat-and-bar');
    expect(text()).toContain('Phách và bar');
    expect(text()).toContain('Mục tiêu');
    expect(text()).toContain('Bạn sẽ cần');
    expect(text()).toContain('Từ buổi trước');
    expect(container.querySelector('.session-recap a.back[href="/theory/s/major-or-minor"]')?.textContent).toBe(
      '← Quay lại buổi trước',
    );
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();
  });

  it('advances bar highlight, beat indicator, and responds to tempo slider in strumAlong', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player } = fakePlayer();
      render('/theory/s/beat-and-bar', player);

      const playSection = container.querySelector('section#play')!;
      const playBtn = [...playSection.querySelectorAll('button')].find(
        (b) => b.textContent === 'Play',
      )!;
      const tempoInput = playSection.querySelector('input[type="range"]') as HTMLInputElement;
      expect(tempoInput).not.toBeNull();
      expect(tempoInput.value).toBe('60');

      // Change tempo to 120
      act(() => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(
          tempoInput,
          '120',
        );
        tempoInput.dispatchEvent(new Event('change', { bubbles: true }));
      });
      expect(playSection.textContent).toContain('120 BPM');

      // Play and watch bars advance
      click(playBtn);

      // At 120 BPM: 1 beat = 0.5s, 1 eighth = 0.25s, 1 bar (4 beats) = 2.0s
      // Initially at step 0 (bar 0)
      act(() => vi.advanceTimersByTime(100));
      expect(playSection.querySelector('.bars .bar.on text.deg')?.textContent).toBe('i');

      // Advance by 2.1s -> should be in bar 1
      act(() => vi.advanceTimersByTime(2100));
      const activeBar = playSection.querySelector('.bars .bar.on');
      expect(activeBar).not.toBeNull();

      click([...playSection.querySelectorAll('button')].find((b) => b.textContent === 'Stop')!);
      act(() => vi.advanceTimersByTime(100));
      expect(playSection.querySelector('.bars .bar.on')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('verifies session 1 (/theory/s/major-or-minor) is untouched', () => {
    render('/theory/s/major-or-minor');
    expect(text()).toContain('Happy or sad: major and minor');
    const headings = PARTS.map((p) => container.querySelector(`section#${p} h2`)!.textContent);
    expect(headings).toEqual(['Listen', 'Understand', 'Play', 'Challenge']);
  });

  it('renders session 3 (/theory/s/find-the-root) focused on string 6 naturals, hides Roman numerals in Play, and shows string 6 neck in Challenge', () => {
    render('/theory/s/find-the-root');
    expect(text()).toContain('The root: the note that sounds like home');

    // Understand: only string 6 is shown in home scene, names start hidden, and no ♯/♭ pool switch
    const understand = container.querySelector('section#understand')!;
    expect(understand.querySelectorAll('.homemap .finder')).toHaveLength(0);
    expect(understand.textContent).not.toContain('String 5');
    expect(understand.textContent).not.toContain('All 12 (♯/♭)');
    const showBtn = [...understand.querySelectorAll('[role="radio"]')].find(
      (b) => b.textContent === 'Show',
    )!;
    const hideBtn = [...understand.querySelectorAll('[role="radio"]')].find(
      (b) => b.textContent === 'Hide',
    )!;
    expect(hideBtn.getAttribute('aria-checked')).toBe('true');
    click(showBtn);
    expect(understand.querySelectorAll('.homemap .finder')).toHaveLength(1);
    expect(understand.textContent).toContain('String 6');

    // Play: BarGrid shows chord symbol G without Roman numeral I
    const play = container.querySelector('section#play')!;
    expect([...play.querySelectorAll('.bars text.sym')].map((t) => t.textContent?.trim())).toEqual([
      'G',
      'G',
      'G',
      'G',
    ]);
    expect([...play.querySelectorAll('.bars text.deg')].map((t) => t.textContent?.trim())).toEqual([
      '',
      '',
      '',
      '',
    ]);

    // Challenge: starts with a interactive string 6 neck, reveals root on string 6 without a chord card
    const challenge = container.querySelector('section#challenge')!;
    click([...challenge.querySelectorAll('button')].find((b) => b.textContent === 'Start')!);
    expect(challenge.querySelector('svg')).not.toBeNull();
    click([...challenge.querySelectorAll('button')].find((b) => b.textContent === 'Show answer')!);
    expect(challenge.textContent).toMatch(/The root is [GADCE]: fret \d+ on string 6\./);
    expect(challenge.querySelector('.power-symbol')).toBeNull();
  });

  it('renders session 4 (/theory/s/melody-by-ear) top to bottom in English and Vietnamese', () => {
    // English
    render('/theory/s/melody-by-ear');
    expect(text()).toContain('Find a melody by ear');
    expect(text()).toContain('Goal');
    expect(text()).toContain('You will need');
    expect(text()).toContain('From the last session');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();

    // Vietnamese
    act(() => root.unmount());
    root = createRoot(container);
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/melody-by-ear');
    expect(text()).toContain('Tìm giai điệu bằng tai');
    expect(text()).toContain('Mục tiêu');
    expect(text()).toContain('Bạn sẽ cần');
    expect(text()).toContain('Từ buổi trước');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();
  });

  it('renders session 5 (/theory/s/chord-family) top to bottom, shows stage B on path page, verifies chord cards and challenge grid', () => {
    // Path page shows stage B with session 5
    render('/theory');
    const sections = container.querySelectorAll('section.contents > section');
    const stageB = sections[1];
    expect(stageB).toBeDefined();
    const stageBLinks = [...stageB!.querySelectorAll('a.lesson-card')].map((a) => a.getAttribute('href'));
    expect(stageBLinks).toEqual([
      '/theory/s/chord-family',
      '/theory/s/chord-changes',
      '/theory/s/one-four-five',
      '/theory/s/first-song',
      '/theory/s/change-key',
    ]);

    // Navigate to session 5
    click(stageB!.querySelector('a.lesson-card')!);
    expect(window.location.pathname).toBe('/theory/s/chord-family');
    expect(text()).toContain('Three chords that belong together');
    expect(text()).toContain('Goal');
    expect(text()).toContain('You will need');
    expect(text()).toContain('From the last session');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();

    // Play part: chord cards show G, C, D with I, IV, V
    const playSection = container.querySelector('section#play')!;
    const cardSymbols = [...playSection.querySelectorAll('.power-symbol')].map((b) => [
      b.querySelector('span:first-child')?.textContent,
      b.querySelector('.muted')?.textContent,
    ]);
    expect(cardSymbols).toEqual([
      ['G', 'I'],
      ['C', 'IV'],
      ['D', 'V'],
    ]);

    // Play part strumAlong shows chord names (G, C, D, G)
    const playGridSyms = [...playSection.querySelectorAll('.bars text.sym')].map((t) => t.textContent?.trim());
    expect(playGridSyms).toEqual(['G', 'C', 'D', 'G']);

    // Challenge part strumAlong hides chord names (numeralsOnly: true)
    const challengeSection = container.querySelector('section#challenge')!;
    const challengeGridDegrees = [...challengeSection.querySelectorAll('.bars text.deg')].map((t) => t.textContent?.trim());
    expect(challengeGridDegrees).toEqual(['I', 'IV', 'V', 'I']);
    const challengeGridSyms = [...challengeSection.querySelectorAll('.bars text.sym')].map((t) => t.textContent?.trim());
    expect(challengeGridSyms).toEqual(['', '', '', '']);

    // Vietnamese
    act(() => root.unmount());
    root = createRoot(container);
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/chord-family');
    expect(text()).toContain('Ba hợp âm thuộc về nhau');
    expect(text()).toContain('Mục tiêu');
    expect(text()).toContain('Bạn sẽ cần');
    expect(text()).toContain('Từ buổi trước');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();
  });

  it('renders session 6 (/theory/s/chord-changes) top to bottom in English and Vietnamese', () => {
    // English
    render('/theory/s/chord-changes');
    expect(text()).toContain('When do the chords change?');
    expect(text()).toContain('Goal');
    expect(text()).toContain('You will need');
    expect(text()).toContain('From the last session');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();

    // Vietnamese
    act(() => root.unmount());
    root = createRoot(container);
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/chord-changes');
    expect(text()).toContain('Khi nào hợp âm thay đổi?');
    expect(text()).toContain('Mục tiêu');
    expect(text()).toContain('Bạn sẽ cần');
    expect(text()).toContain('Từ buổi trước');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();
  });

  it('renders session 7 (/theory/s/one-four-five) top to bottom in English and Vietnamese', () => {
    // English
    render('/theory/s/one-four-five');
    expect(text()).toContain('I, IV or V?');
    expect(text()).toContain('Goal');
    expect(text()).toContain('You will need');
    expect(text()).toContain('From the last session');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();

    // Vietnamese
    act(() => root.unmount());
    root = createRoot(container);
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/one-four-five');
    expect(text()).toContain('I, IV hay V?');
    expect(text()).toContain('Mục tiêu');
    expect(text()).toContain('Bạn sẽ cần');
    expect(text()).toContain('Từ buổi trước');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();
  });

  it('opens session 8 and in the first bench presses Check marking every slot right', () => {
    render('/theory/s/first-song');
    const listenSection = container.querySelector('section#listen')!;
    expect(listenSection).not.toBeNull();

    const checkBtn = [...listenSection.querySelectorAll('button')].find(
      (b) => b.textContent === 'Check',
    )!;
    expect(checkBtn).toBeDefined();
    click(checkBtn);

    const slots = listenSection.querySelectorAll('.song-slot');
    expect(slots.length).toBe(16);
    for (const slot of slots) {
      expect(slot.classList.contains('right')).toBe(true);
      expect(slot.getAttribute('aria-label')).toContain('Right');
    }
    expect(listenSection.textContent).toContain('Every slot fits the I chord!');
  });

  it('renders session 8 (/theory/s/first-song) top to bottom in English and Vietnamese', () => {
    // English
    render('/theory/s/first-song');
    expect(text()).toContain('Your first song by ear');
    expect(text()).toContain('Goal');
    expect(text()).toContain('You will need');
    expect(text()).toContain('From the last session');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();

    // Vietnamese
    act(() => root.unmount());
    root = createRoot(container);
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/first-song');
    expect(text()).toContain('Bài hát đầu tiên bằng tai');
    expect(text()).toContain('Mục tiêu');
    expect(text()).toContain('Bạn sẽ cần');
    expect(text()).toContain('Từ buổi trước');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();
  });

  it('renders session 9 (/theory/s/change-key) top to bottom in English and Vietnamese', () => {
    // English
    render('/theory/s/change-key');
    expect(text()).toContain('Change the key');
    expect(text()).toContain('Goal');
    expect(text()).toContain('You will need');
    expect(text()).toContain('From the last session');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();

    // Vietnamese
    act(() => root.unmount());
    root = createRoot(container);
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/change-key');
    expect(text()).toContain('Đổi giọng');
    expect(text()).toContain('Mục tiêu');
    expect(text()).toContain('Bạn sẽ cần');
    expect(text()).toContain('Từ buổi trước');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();
  });

  it('session 9 interactive: capo table reads G to C, strum-along switches G/D/A, song bench switches D/A and keeps strum speed', () => {
    render('/theory/s/change-key');

    // 1. Capo table reads G, A♭, A, B♭, B, C for frets 0–5
    const capoTable = container.querySelector('table.capo-table')!;
    expect(capoTable).not.toBeNull();
    const capoRows = [...capoTable.querySelectorAll('tbody tr')];
    expect(capoRows.map((r) => r.querySelector('td')?.textContent)).toEqual([
      'G',
      'A♭',
      'A',
      'B♭',
      'B',
      'C',
    ]);

    // 2. Strum-along in Play section switches between G, D, A
    const playSection = container.querySelector('section#play')!;
    const keyChips = [...playSection.querySelectorAll('.group [role="radio"]')];
    expect(keyChips.map((c) => c.textContent)).toEqual(['G', 'D', 'A']);
    click(keyChips[1]!); // click D
    expect(keyChips[1]!.getAttribute('aria-checked')).toBe('true');

    // 3. Strum speed setting persists
    const settingsBar = container.querySelector('.session-settings-bar')!;
    const fastChip = [...settingsBar.querySelectorAll('[role="radio"]')].find(
      (b) => b.textContent === 'Fast',
    )!;
    click(fastChip);

    // Switch key in song bench to A
    const challengeSection = container.querySelector('section#challenge')!;
    const songKeyChips = [...challengeSection.querySelectorAll('.group [role="radio"]')];
    expect(songKeyChips.map((c) => c.textContent)).toEqual(['D', 'A']);
    click(songKeyChips[1]!); // switch to A
    expect(songKeyChips[1]!.getAttribute('aria-checked')).toBe('true');

    // Check strum speed is still Fast
    expect(fastChip.getAttribute('aria-checked')).toBe('true');

    // Twinkle has 24 chord slots. Fill them with correct chords from reference.
    const twinkleNumerals = SONGS['twinkle'].chords;
    const poolChips = [...challengeSection.querySelectorAll('button.song-chord-chip')];
    const slots = [...challengeSection.querySelectorAll('button.song-slot')];
    expect(slots.length).toBe(24);

    for (let i = 0; i < 24; i++) {
      click(slots[i]!);
      const chip = poolChips.find((c) => c.querySelector('strong')?.textContent === twinkleNumerals[i]!)!;
      click(chip);
    }

    // Check in A
    const checkBtn = [...challengeSection.querySelectorAll('button')].find(
      (b) => b.textContent === 'Check',
    )!;
    click(checkBtn);
    expect(challengeSection.textContent).toContain('All right:');

    // Switch back to D and check that re-judging works
    click(songKeyChips[0]!); // switch to D
    click(checkBtn);
    expect(challengeSection.textContent).toContain('All right:');
  });

  it('renders session 10 (/theory/s/the-six-chord) top to bottom in English and Vietnamese', () => {
    // English
    render('/theory/s/the-six-chord');
    expect(text()).toContain('The sad chord in a happy key: vi');
    expect(text()).toContain('Goal');
    expect(text()).toContain('You will need');
    expect(text()).toContain('From the last session');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();

    // Vietnamese
    act(() => root.unmount());
    root = createRoot(container);
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/the-six-chord');
    expect(text()).toContain('Hợp âm trầm trong giọng trưởng: vi');
    expect(text()).toContain('Mục tiêu');
    expect(text()).toContain('Bạn sẽ cần');
    expect(text()).toContain('Từ buổi trước');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();
  });

  it('renders session 11 (/theory/s/minor-keys) top to bottom in English and Vietnamese', () => {
    // English
    render('/theory/s/minor-keys');
    expect(text()).toContain('Songs in a minor key');
    expect(text()).toContain('Goal');
    expect(text()).toContain('You will need');
    expect(text()).toContain('From the last session');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();

    // Vietnamese
    act(() => root.unmount());
    root = createRoot(container);
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/minor-keys');
    expect(text()).toContain('Các bài hát ở giọng thứ');
    expect(text()).toContain('Mục tiêu');
    expect(text()).toContain('Bạn sẽ cần');
    expect(text()).toContain('Từ buổi trước');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();
  });

  it('session 11 interactive: fill block works in A minor and E minor', () => {
    render('/theory/s/minor-keys');

    const challengeSection = container.querySelector('section#challenge')!;
    expect(challengeSection).not.toBeNull();

    // Key chips in fillBars
    const keyChips = [...challengeSection.querySelectorAll('.controls [role="radio"]')];
    expect(keyChips.map((c) => c.textContent)).toEqual(['A', 'E']);
    expect(keyChips[0]!.getAttribute('aria-checked')).toBe('true');

    // Bar 1 initially shows given chord in A minor (i, Am)
    expect(challengeSection.querySelector('.deg')?.textContent).toBe('i');
    expect(challengeSection.querySelector('.sym')?.textContent).toBe('Am');

    // Start round in A minor
    const startBtn = [...challengeSection.querySelectorAll('button')].find(
      (b) => b.textContent === 'Start',
    )!;
    click(startBtn);

    // Groups for bars 2, 3, 4 show roman numerals ['i', 'iv', 'V', 'VI', 'VII']
    const groupsA = [...challengeSection.querySelectorAll('[role="radiogroup"]')].filter(
      (g) => g.getAttribute('aria-label')?.startsWith('Bar '),
    );
    expect(groupsA.length).toBe(3);
    const numeralsA = [...groupsA[0]!.querySelectorAll('button')].map((b) => b.textContent);
    expect(numeralsA).toEqual(['i', 'iv', 'V', 'VI', 'VII']);

    // Switch to E minor
    click(keyChips[1]!);
    expect(keyChips[1]!.getAttribute('aria-checked')).toBe('true');

    // In E minor, bar 1 given chord is Em
    expect(challengeSection.querySelector('.deg')?.textContent).toBe('i');
    expect(challengeSection.querySelector('.sym')?.textContent).toBe('Em');
  });

  it('renders session 12 (/theory/s/seventh-chords) top to bottom in English and Vietnamese', () => {
    // English
    render('/theory/s/seventh-chords');
    expect(text()).toContain('The 7th chord pulls home');
    expect(text()).toContain('Goal');
    expect(text()).toContain('You will need');
    expect(text()).toContain('From the last session');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();

    // Vietnamese
    act(() => root.unmount());
    root = createRoot(container);
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/seventh-chords');
    expect(text()).toContain('Hợp âm 7 hút về nhà');
    expect(text()).toContain('Mục tiêu');
    expect(text()).toContain('Bạn sẽ cần');
    expect(text()).toContain('Từ buổi trước');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();
  });

  it('renders session 13 (/theory/s/three-four) top to bottom in English and Vietnamese', () => {
    // English
    render('/theory/s/three-four');
    expect(text()).toContain('Three beats in a bar');
    expect(text()).toContain('Goal');
    expect(text()).toContain('You will need');
    expect(text()).toContain('From the last session');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();

    // Vietnamese
    act(() => root.unmount());
    root = createRoot(container);
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/three-four');
    expect(text()).toContain('Ba phách trong một bar');
    expect(text()).toContain('Mục tiêu');
    expect(text()).toContain('Bạn sẽ cần');
    expect(text()).toContain('Từ buổi trước');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();
  });

  it('renders session 16 in English and Vietnamese and continues to session 17', () => {
    // English
    render('/theory/s/new-song');
    expect(text()).toContain('Work out a new song');
    expect(text()).toContain('Goal');
    expect(text()).toContain('You will need');
    expect(text()).toContain('From the last session');
    for (const p of PARTS) {
      expect(container.querySelector(`section#${p}`)).not.toBeNull();
    }
    // Listen part has 5 paragraphs and 0 interactive blocks
    const listenSection = container.querySelector('section#listen')!;
    expect(listenSection.querySelectorAll('p')).toHaveLength(5);
    expect(listenSection.querySelector('button')).toBeNull();

    // Check section
    expect(container.querySelector('section#check')).not.toBeNull();
    expect(container.querySelector('section#done')).not.toBeNull();

    // Complete session 16
    const checkBoxes = container.querySelectorAll('section#done input[type="checkbox"]');
    expect(checkBoxes).toHaveLength(3);
    checkBoxes.forEach((box) => click(box));
    expect(text()).toContain('Session complete.');
    const leadLink = container.querySelector('section#done a.btn[href="/theory/s/minor-pentatonic-box"]')!;
    expect(leadLink).not.toBeNull();
    expect(leadLink.textContent).toBe('Next session →');
    const practiceLink = container.querySelector('section#done a.trainer')!;
    expect(practiceLink).not.toBeNull();
    expect(practiceLink.textContent).toBe('Practise licks over G–D–Em–C (I–V–vi–IV) in Practice →');
    expect(payload(practiceLink).lang).toBe('en');
    expect(payload(practiceLink).state.key).toEqual({
      tonic: { letter: 'G', alter: 0 },
      scaleId: 'major',
    });
    expect(
      payload(practiceLink).state.progression.map(
        (c: { chord: { tonic: { letter: string; alter: number }; quality: string } }) =>
          `${c.chord.tonic.letter}${c.chord.quality}`,
      ),
    ).toEqual(['GM', 'DM', 'Em', 'CM']);

    // Vietnamese
    act(() => root.unmount());
    root = createRoot(container);
    localStorage.clear();
    localStorage.setItem(LANG_STORAGE_KEY, 'vi');
    render('/theory/s/new-song');
    expect(text()).toContain('Dò hợp âm một bài hát mới');
    expect(text()).toContain('Mục tiêu');
    expect(text()).toContain('Bạn sẽ cần');
    expect(text()).toContain('Từ buổi trước');
    const viListenSection = container.querySelector('section#listen')!;
    expect(viListenSection.querySelectorAll('p')).toHaveLength(5);
    expect(viListenSection.querySelector('button')).toBeNull();

    // Ticking in Vietnamese shows Vietnamese lead link
    const viBoxes = container.querySelectorAll('section#done input[type="checkbox"]');
    viBoxes.forEach((box) => click(box));
    expect(text()).toContain('Đã hoàn thành buổi học.');
    const viLeadLink = container.querySelector('section#done a.btn[href="/theory/s/minor-pentatonic-box"]')!;
    expect(viLeadLink).not.toBeNull();
    expect(viLeadLink.textContent).toBe('Buổi học tiếp theo →');
    const viPracticeLink = container.querySelector('section#done a.trainer')!;
    expect(viPracticeLink).not.toBeNull();
    expect(viPracticeLink.textContent).toBe('Tập lick trên G–D–Em–C (I–V–vi–IV) trong app Luyện tập →');
    expect(payload(viPracticeLink).lang).toBe('vi');
  });

  it('starts the next lesson with its own controls and no answers or playback from the previous session', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'] });
    try {
      const { player, plucked } = fakePlayer();
      const playButton = (label: string) =>
        [...container.querySelectorAll('#play button')].find((b) => b.textContent === label)!;
      const next = () => click(container.querySelector('a.lesson-nav-card.next')!);

      render('/theory/s/the-blue-note', player);
      click(playButton('E'));
      click(container.querySelector('#check button')!);
      next();
      expect(container.querySelector('#play button[aria-checked="true"]')?.textContent).toBe('A');
      expect(container.querySelector('#check button[aria-pressed="true"]')).toBeNull();

      click(playButton('Play'));
      act(() => vi.advanceTimersByTime(18_000));
      expect(playButton('Stop')).toBeDefined();
      next();
      expect(container.querySelector('h1')?.textContent).toBe('Legato and slides');
      expect(playButton('Play')).toBeDefined();
      const before = plucked.length;
      act(() => vi.advanceTimersByTime(1_000));
      expect(plucked).toHaveLength(before);
    } finally {
      vi.useRealTimers();
    }
  });

  it.each([
    ['en', 'Your first solo', 'Start', 'Show answer', 'Hear the root', 'Play again', 'Record', 'You have completed every session.'],
    ['vi', 'Bản solo đầu tiên của bạn', 'Bắt đầu', 'Mở đáp án', 'Nghe root', 'Nghe lại', 'Thu', 'Bạn đã hoàn thành tất cả các buổi học.'],
  ])('reveals the listening answer and opens Practice after the final guitar self-check (%s)', (lang, title, start, reveal, hearRoot, replay, record, allDone) => {
    const ticks = Object.fromEntries(
      SESSIONS.slice(0, -1).map((session) => [session.slug, session.copy.en.canDo.map((_, i) => i)]),
    );
    localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify({ v: 1, ticks }));
    const { player, plucked } = fakePlayer();
    render(`/theory/s/your-first-solo?lang=${lang}`, player);

    expect(container.querySelector('h1')?.textContent).toBe(title);
    const listen = container.querySelector('#listen')!;
    const random = vi.spyOn(Math, 'random').mockReturnValueOnce(0);
    try {
      click(button(start));
    } finally {
      random.mockRestore();
    }
    expect(plucked.length).toBeGreaterThan(1);
    const backingNotes = [...plucked];
    expect(listen.textContent).not.toContain('G major pentatonic');
    expect(listen.querySelector('[aria-live]')).toBeNull();
    expect(button(hearRoot)).toBeUndefined();

    // The prerecorded listening example and the recording booth share one player.
    const recordButton = button(record);
    const cancel = vi.spyOn(player, 'cancel');
    click(recordButton);
    expect(cancel).toHaveBeenCalledOnce();
    cancel.mockRestore();
    expect(button(record)).toBeUndefined();

    click(button(reveal));
    expect(listen.querySelector('[aria-live]')?.textContent).toContain('G major pentatonic');
    expect(button(record)?.closest('section')?.id).toBe('challenge');
    const beforeRoot = plucked.length;
    click(button(hearRoot));
    expect(plucked.slice(beforeRoot)).toEqual([43]);
    const beforeReplay = plucked.length;
    click([...listen.querySelectorAll('button')].find((control) => control.textContent === replay)!);
    expect(plucked.slice(beforeReplay)).toEqual(backingNotes);

    const done = container.querySelector('#done')!;
    const boxes = [...done.querySelectorAll('input[type="checkbox"]')];
    expect(boxes).toHaveLength(3);
    boxes.slice(0, 2).forEach(click);
    expect(done.querySelector('a.trainer')).toBeNull();
    expect(done.textContent).not.toContain(allDone);
    click(boxes[2]!);

    expect(done.querySelector('[role="status"]')?.textContent).toBe(allDone);
    expect(done.querySelector(`a[href="/?lang=${lang}"]`)).not.toBeNull();
    expect(done.querySelector('a[href="/theory/review"]')).not.toBeNull();
    const practice = payload(done.querySelector('a.trainer')!);
    expect(practice).toMatchObject({
      lang,
      state: {
        key: { tonic: { letter: 'A', alter: 0 }, scaleId: 'blues' },
        positions: [0],
        swingEnabled: true,
      },
    });
    const bars = practice.state.progression.flatMap(
      ({ bars, chord }: { bars: number; chord: { tonic: { letter: string }; quality: string } }) =>
        Array.from({ length: bars }, () => `${chord.tonic.letter}:${chord.quality}`),
    );
    expect(bars).toEqual('A A A A D D A A E D A A'.split(' ').map((root) => `${root}:dom7`));

    click(container.querySelector('.hero a[href="/theory"]')!);
    const hero = container.querySelector('.hero')!;
    expect(hero.textContent).toContain(allDone);
    expect(hero.querySelector(`a[href="/?lang=${lang}"]`)).not.toBeNull();
    expect(hero.querySelector('a[href="/theory/review"]')).not.toBeNull();
  });

  it('echoes a box phrase and plays the transposable session 17 backing', () => {
    const { player, plucked } = fakePlayer();
    render('/theory/s/minor-pentatonic-box', player);
    expect(text()).toContain('Five notes in box 1');
    expect(plucked).toEqual([]);
    const listen = container.querySelector('#listen')!;
    click(listen.querySelector('button')!);
    const call = plucked.slice();
    expect(call).toHaveLength(3);
    const box = earWindow(parseNote('A'));
    for (const midi of call.slice(1)) {
      const note = box.notes.find((n) => n.midi === midi)!;
      click(listen.querySelector(`.dot[aria-label*="fret ${note.fret}, string ${note.string}"]`)!);
    }
    expect(listen.textContent).toContain('Next');
    const track = [...container.querySelectorAll('#play .board')].find((b) => b.querySelector('.bars'))!;
    const control = (label: string) => [...track.querySelectorAll('button')].find((b) => b.textContent === label)!;
    click(control('E'));
    expect(track.textContent).toContain('Em');
    click(control('Play'));
    expect(control('Stop')).toBeDefined();
    click(control('Stop'));
    click(container.querySelector('button[lang="vi"]')!);
    expect(text()).toContain('Năm nốt trong box 1');
    expect(container.querySelector('.session-ear-link a')?.getAttribute('href')).toBe('/ear-training?level=12&lang=vi');
  });

  it('plays the same box phrase two frets higher and stops when the key cycle takes over', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    try {
      const { player, plucked } = fakePlayer();
      render('/theory/s/pentatonic-keys-and-modes', player);
      const board = container.querySelector('#understand .board')!;
      const button = (label: string) =>
        [...board.querySelectorAll('button')].find((b) => b.textContent === label)!;
      const compare = 'Hear the same phrase in A minor and B minor';
      click(button(compare));
      expect(board.querySelector('.dot.hit')?.getAttribute('aria-label')).toContain('fret 5, string 6');
      act(() => vi.advanceTimersByTime(4 * 520));
      expect(board.querySelector('.dot.hit')?.getAttribute('aria-label')).toContain('fret 7, string 6');
      act(() => vi.advanceTimersByTime(4 * 520));
      expect(plucked).toEqual([45, 48, 50, 45, 47, 50, 52, 47]);
      expect(board.querySelector('.dot.hit')).toBeNull();

      click(button(compare));
      click(button('Slide through keys'));
      click(button('Stop'));
      const count = plucked.length;
      act(() => vi.advanceTimersByTime(4000));
      expect(plucked).toHaveLength(count);
    } finally {
      vi.useRealTimers();
    }
  });

  it('gives the starting fret, then reveals and plays both higher octaves in Vietnamese', () => {
    const { player, plucked } = fakePlayer();
    render('/theory/s/octave-shapes', player);
    expect(text()).toContain('Find the root with octave shapes');
    click(container.querySelector('button[lang="vi"]')!);
    const challenge = container.querySelector('#challenge .board')!;
    click(challenge.querySelector('button')!);
    const fret = plucked[0]! - 40;
    expect(plucked).toHaveLength(1);
    expect(challenge.querySelector('.question')!.textContent).toContain(`dây 6 phím ${fret}`);
    expect(challenge.querySelector('.good')).toBeNull();
    click(challenge.querySelectorAll('button')[1]!);
    expect(challenge.querySelector('.good')!.textContent).toContain(`dây 4 phím ${fret + 2}, rồi dây 2 phím ${fret + 5}`);
    expect(plucked.slice(1)).toEqual([40 + fret, 52 + fret, 64 + fret]);
  });

  it('plays the session 20 crossing in both directions and links to Practice after the self-check', () => {
    const { player, plucked } = fakePlayer();
    render('/theory/s/five-boxes-and-sequences', player);
    expect(text()).toContain('Connect the pentatonic boxes');

    const challenge = container.querySelector('#challenge')!;
    for (const fret of [5, 8, 10, 10, 8, 5]) {
      click(challenge.querySelector(`[aria-label*="fret ${fret}, string 1"]`)!);
    }
    expect(plucked).toEqual([69, 72, 74, 74, 72, 69]);

    click(container.querySelector('button[lang="vi"]')!);
    expect(text()).toContain('Nối các box pentatonic');
    const done = container.querySelector('#done')!;
    expect(done.querySelector('a.trainer')).toBeNull();
    done.querySelectorAll('input[type="checkbox"]').forEach(click);
    expect(payload(done.querySelector('a.trainer')!)).toMatchObject({
      lang: 'vi',
      state: { key: { scaleId: 'minorPentatonic' }, positions: [0, 1] },
    });
  });

  it('plays a full chorus before session 21 asks for the three missing chords', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'] });
    try {
      const { player, clicks } = fakePlayer();
      render('/theory/s/shuffle-and-twelve-bar', player);
      expect(text()).toContain('Shuffle and the 12-bar blues');
      const challenge = container.querySelector('#challenge')!;
      const control = (label: string) => [...challenge.querySelectorAll('button')].find((b) => b.textContent === label)!;
      const choices = () => [...challenge.querySelectorAll('[role="radiogroup"]')];
      click(control('Start'));
      expect(choices()).toHaveLength(0);
      click(control('Stop'));
      expect(choices()).toHaveLength(0);

      clicks.length = 0;
      click(control('Play again'));
      act(() => vi.advanceTimersByTime(35_000));
      expect(clicks).toHaveLength(48);
      expect(choices().map((group) => group.getAttribute('aria-label'))).toEqual(['Bar 5', 'Bar 9', 'Bar 10']);
      choices().forEach((group, i) => {
        const answer = ['IV7', 'V7', 'IV7'][i];
        click([...group.querySelectorAll('button')].find((b) => b.textContent === answer)!);
      });
      click(control('Check'));
      expect(challenge.querySelectorAll('.mark.good')).toHaveLength(3);
      const chords = [...challenge.querySelectorAll('.sym')].map((symbol) => symbol.textContent);
      expect(chords).toHaveLength(12);
      expect([chords[4], chords[8], chords[9]]).toEqual(['D7', 'E7', 'D7']);

      click(container.querySelector('button[lang="vi"]')!);
      expect(text()).toContain('Shuffle và 12-bar blues');
      const done = container.querySelector('#done')!;
      done.querySelectorAll('input[type="checkbox"]').forEach(click);
      const { state, lang } = payload(done.querySelector('a.trainer')!);
      expect(lang).toBe('vi');
      expect(state.swingEnabled).toBe(true);
      const bars = state.progression.flatMap(({ bars, chord }: { bars: number; chord: { tonic: { letter: string }; quality: string } }) =>
        Array(bars).fill(`${chord.tonic.letter}:${chord.quality}`),
      );
      expect(bars).toHaveLength(12);
      expect([bars[4], bars[8], bars[9]]).toEqual(['D:dom7', 'E:dom7', 'D:dom7']);
    } finally {
      vi.useRealTimers();
    }
  });

  it('plays the fixed blue-note lick first, then offers another phrase in session 22', () => {
    const { player, plucked } = fakePlayer();
    render('/theory/s/the-blue-note', player);
    expect(container.querySelector('h1')?.textContent).toBe('The blue note');
    const challenge = container.querySelector('#challenge')!;
    click(challenge.querySelector('button')!);
    expect(plucked).toEqual([45, 50, 51, 52]);
    for (const fret of [5, 6, 7]) {
      click(challenge.querySelector(`[aria-label*="fret ${fret}, string 5"]`)!);
    }
    const beforeNext = plucked.length;
    click([...challenge.querySelectorAll('button')].find((b) => b.textContent === 'Next')!);
    expect(plucked).toHaveLength(beforeNext + 4);
    expect(plucked[beforeNext]).not.toBe(45);

    click(container.querySelector('button[lang="vi"]')!);
    expect(container.querySelector('h1')?.textContent).toBe('Blue note');
    expect(container.querySelector('a[href^="/ear-training?level=13"]')?.getAttribute('href')).toBe('/ear-training?level=13&lang=vi');
  });

  it('plays a reference and a bend in session 23’s listening round and Vietnamese challenge', () => {
    const { player, plucked } = fakePlayer();
    render('/theory/s/bends-and-vibrato', player);
    expect(container.querySelector('h1')?.textContent).toBe('Bends and vibrato');
    click(container.querySelector('#listen button')!);
    expect(plucked).toHaveLength(2);
    expect(plucked[0]! - plucked[1]!).toBe(2);

    click(container.querySelector('button[lang="vi"]')!);
    expect(container.querySelector('h1')?.textContent).toBe('Bend và vibrato');
    const challenge = container.querySelector('#challenge')!;
    click(challenge.querySelector('button')!);
    expect(plucked).toHaveLength(4);
    expect(plucked[2]! - plucked[3]!).toBe(2);
    expect(challenge.textContent).toContain('Đúng cao độ');
  });

  it('shows all three techniques and sounds one attack per pair in the session 24 tab', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'] });
    try {
      const { player, plucked } = fakePlayer();
      render('/theory/s/legato-and-slides', player);
      expect(container.querySelector('h1')?.textContent).toBe('Legato and slides');
      const challenge = container.querySelector('#challenge')!;
      const marks = [...challenge.querySelectorAll('.tab [role="button"]')].map((note) => note.textContent);
      expect(marks).toEqual(['5', 'h8', '8', 'p5', '5', '/8~']);
      click(button('Play the tab'));
      act(() => vi.advanceTimersByTime(7_000));
      expect(plucked).toEqual([69, 72, 69]);

      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe('Legato và slide');
      expect(button('Phát câu trên tab')).toBeDefined();
    } finally {
      vi.useRealTimers();
    }
  });

  it('plays the two-bar blues call, leaves two bars to answer, and hands the whole chorus to Practice', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'] });
    try {
      const { player, plucked } = fakePlayer();
      const pluck = vi.spyOn(player, 'pluck');
      const lead = () => pluck.mock.calls.filter(([, , , glide]) => glide).map(([midi]) => midi);
      render('/theory/s/first-blues-licks', player);
      expect(container.querySelector('h1')?.textContent).toBe('First blues licks');
      const challenge = container.querySelector('#challenge')!;
      click(challenge.querySelector('button')!);
      act(() => vi.advanceTimersByTime(6_000));
      expect(challenge.textContent).toContain('Your turn to answer');
      const call = [57, 60, 63, 64, 60, 62];
      expect(lead()).toEqual(call);

      const beforeAnswer = plucked.length;
      act(() => vi.advanceTimersByTime(5_000));
      expect(plucked.length).toBeGreaterThan(beforeAnswer);
      expect(lead()).toEqual(call);

      act(() => vi.advanceTimersByTime(5_000));
      expect(lead()).toEqual([...call, ...call]);
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe('Lick blues đầu tiên');
      expect(challenge.textContent).toContain('Nghe câu gọi');
      click(challenge.querySelector('button')!);
      expect(container.querySelector('.session-ear-link a')?.getAttribute('href')).toBe('/ear-training?level=14&lang=vi');

      const done = container.querySelector('#done')!;
      done.querySelectorAll('input[type="checkbox"]').forEach(click);
      const { state, lang } = payload(done.querySelector('a.trainer')!);
      expect(lang).toBe('vi');
      expect(state).toMatchObject({ key: { scaleId: 'blues' }, positions: [0], swingEnabled: true });
      expect(state.progression.reduce((sum: number, chord: { bars: number }) => sum + chord.bars, 0)).toBe(12);
    } finally {
      vi.useRealTimers();
    }
  });

  it('rests through beat four before repeating the session 26 riff', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'] });
    try {
      const { player, plucked } = fakePlayer();
      render('/theory/s/power-chords-and-palm-mute', player);
      expect(container.querySelector('h1')?.textContent).toBe('Power chords and palm mute');
      const riff = container.querySelector('#play .board')!;
      click(riff.querySelector('button.btn')!);
      act(() => vi.advanceTimersByTime(1_900));
      expect(plucked).toHaveLength(12);
      act(() => vi.advanceTimersByTime(500));
      expect(plucked).toHaveLength(12);
      act(() => vi.advanceTimersByTime(250));
      expect(plucked.slice(12)).toEqual([40, 47]);

      const a = [...riff.querySelectorAll('[role="radio"]')].find((radio) => radio.textContent === 'A')!;
      click(a);
      click(riff.querySelector('button.btn')!);
      expect(plucked.slice(-2)).toEqual([45, 52]);
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe('Power chord và palm mute');
      expect(riff.querySelector('[aria-label="Dấu lặng"]')).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('plays the session 27 double-stop answer and shows where it fits in the chorus', () => {
    const { player, plucked } = fakePlayer();
    render('/theory/s/double-stops-and-boogie', player);
    expect(container.querySelector('h1')?.textContent).toBe('Double stops and boogie');
    click(button('2–1 · 5'));
    click(button('Slide in'));
    expect(plucked).toEqual([62, 67]);

    const challenge = container.querySelector('#challenge')!;
    expect(challenge.querySelectorAll('.bars .sym')).toHaveLength(12);
    expect(challenge.textContent).toContain('beat 1 of bar 12');
    click(container.querySelector('button[lang="vi"]')!);
    expect(container.querySelector('h1')?.textContent).toBe('Double stop và boogie');
    expect(challenge.textContent).toContain('phách 1 của bar 12');
    expect(challenge.textContent).toContain('6/4');
  });

  it('plays the chord-tone drill and updates the same box across the Am–G change in session 28', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'] });
    try {
      const { player, plucked } = fakePlayer();
      const muted = vi.spyOn(player, 'mute');
      render('/theory/s/chord-tones-in-the-box', player);
      expect(container.querySelector('h1')?.textContent).toBe('Chord tones in the box');
      click(container.querySelector('#listen button')!);
      expect(plucked.length).toBeGreaterThan(3);

      const play = container.querySelector('#play')!;
      const onStringTwo = (note: string, fret: number) => play.querySelector(`[aria-label^="${note}, fret ${fret}, string 2"]`);
      expect(onStringTwo('E', 5)?.textContent).toBe('5');
      click([...play.querySelectorAll('button')].find((control) => control.textContent === 'Play')!);
      // The opening Am actually sounds its minor third, C.
      expect(muted.mock.calls.some(([midi]) => midi % 12 === 0)).toBe(true);
      act(() => vi.advanceTimersByTime(3_000));
      expect(onStringTwo('G', 8)?.textContent).toBe('1');
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe('Nốt của hợp âm trong box');
      expect(container.querySelector('.session-ear-link a')?.getAttribute('href')).toBe('/ear-training?level=9&lang=vi');
    } finally {
      vi.useRealTimers();
    }
  });

  it('shows the guide tones in box 1 at the D7 and G7 changes in session 29', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'] });
    try {
      const { player, plucked } = fakePlayer();
      render('/theory/s/guide-tones', player);
      expect(container.querySelector('h1')?.textContent).toBe('Guide tones on the change');
      container.querySelectorAll('#understand .power-symbol').forEach(click);
      expect(plucked).toEqual([61, 67, 69, 62, 66, 72]);

      const bluesTrack = container.querySelector('#play')!;
      const fSharp = () => bluesTrack.querySelector('[aria-label^="F♯, fret 7, string 2, 3"]');
      expect(fSharp()).toBeNull();
      click([...bluesTrack.querySelectorAll('button')].find((control) => control.textContent === 'Play')!);
      act(() => vi.advanceTimersByTime(12_300));
      expect(fSharp()).not.toBeNull();
      click(fSharp()!);
      expect(plucked.at(-1)).toBe(66);

      const jazz = container.querySelector('#challenge')!;
      click(jazz.querySelector('button')!);
      act(() => vi.advanceTimersByTime(3_000));
      expect(jazz.querySelector('[aria-label^="B, fret 7, string 1, 3"]')).not.toBeNull();
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe('Guide tone khi đổi hợp âm');
      expect(jazz.querySelector('[aria-label^="F, phím 6, dây 2, ♭7"]')).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('demonstrates the changed F landing and counts through a full bar of rest in session 30', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'] });
    try {
      const { player, plucked, clicks } = fakePlayer();
      render('/theory/s/phrasing-and-motifs', player);
      expect(container.querySelector('h1')?.textContent).toBe('Phrasing and motifs');
      expect(container.querySelector('#play [aria-label^="F, fret 8, string 5"]')).not.toBeNull();
      click(button('Hear the motif'));
      act(() => vi.advanceTimersByTime(11_000));
      expect(plucked).toEqual([45, 48, 52, 45, 48, 52, 45, 48, 53]);
      expect(clicks).toHaveLength(16);
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe('Xây câu nhạc với motif');
      expect(button('Nghe motif')).toBeDefined();
    } finally {
      vi.useRealTimers();
    }
  });

  it('adds B over the same chord and shows it in the session 31 position', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'] });
    try {
      const { player } = fakePlayer();
      const pluck = vi.spyOn(player, 'pluck');
      render('/theory/s/three-notes-per-string', player);
      expect(container.querySelector('h1')?.textContent).toBe('Three notes per string');
      const listen = container.querySelector('#listen')!;
      click([...listen.querySelectorAll('button')].find((control) => control.textContent === 'Play')!);
      act(() => vi.advanceTimersByTime(5_700));
      // The rock backing uses mute(), so these plucks are the lead line.
      expect(pluck.mock.calls.map(([midi]) => midi)).toEqual([45, 48, 52, 45, 47, 48, 52]);
      const challenge = container.querySelector('#challenge')!;
      expect(challenge.querySelector('[aria-label^="B, fret 7, string 6"]')).not.toBeNull();
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe('Ba nốt mỗi dây');
      expect(challenge.querySelector('[aria-label^="F, phím 8, dây 5"]')).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('renders session 18 pentatonic keys and modes, plays the drill, backing tracks, and switches language', () => {
    const { player, plucked } = fakePlayer();
    render('/theory/s/pentatonic-keys-and-modes', player);
    expect(text()).toContain('Keys and modes');
    expect(plucked).toEqual([]);

    const listen = container.querySelector('#listen')!;
    const startBtn = [...listen.querySelectorAll('button')].find((b) => b.textContent === 'Start')!;
    expect(startBtn).toBeDefined();
    click(startBtn);
    expect(plucked.length).toBeGreaterThan(0);

    const minorBtn = [...listen.querySelectorAll('button')].find((b) => b.textContent === 'Minor pentatonic')!;
    expect(minorBtn).toBeDefined();
    click(minorBtn);
    expect(listen.textContent).toMatch(/over (A|G|E|C|D)/);

    const tracks = [...container.querySelectorAll('#play .board')].filter((b) => b.querySelector('.bars'));
    expect(tracks).toHaveLength(2);
    expect(tracks[0]!.textContent).toContain('Em');
    expect(tracks[1]!.textContent).toContain('G');

    const control = (track: Element, label: string) =>
      [...track.querySelectorAll('button')].find((b) => b.textContent === label)!;
    click(control(tracks[0]!, 'Play'));
    expect(control(tracks[0]!, 'Stop')).toBeDefined();
    click(control(tracks[0]!, 'Stop'));

    click(control(tracks[1]!, 'Play'));
    expect(control(tracks[1]!, 'Stop')).toBeDefined();
    click(control(tracks[1]!, 'Stop'));

    click(container.querySelector('button[lang="vi"]')!);
    expect(text()).toContain('Giọng và mode');
    expect(container.querySelector('.session-ear-link a')?.getAttribute('href')).toBe('/ear-training?level=10&lang=vi');
  });

  it('links sessions with earLevel to Ear training in the page language, and omits the link when unset', () => {
    render('/theory/s/major-or-minor');
    const earLink = container.querySelector('main a[href^="/ear-training"]')!;
    expect(earLink).not.toBeNull();
    expect(earLink.getAttribute('href')).toBe('/ear-training?level=5&lang=en');
    expect(earLink.textContent).toBe('More practice for your ear: Ear training, level 5 →');

    click(container.querySelector('button[lang="vi"]')!);
    expect(earLink.getAttribute('href')).toBe('/ear-training?level=5&lang=vi');
    expect(earLink.textContent).toBe('Luyện thêm cho tai: app Luyện tai, cấp 5 →');

    act(() => root.unmount());
    root = createRoot(container);
    render('/theory/s/beat-and-bar');
    expect(container.querySelector('main a[href^="/ear-training"]')).toBeNull();
  });

  it('links to the arpeggio appendix from PathPage without changing the shared header', () => {
    render('/theory');
    const headerLinks = [...container.querySelectorAll('header.topbar nav a')].map(
      (a) => a.textContent,
    );
    expect(headerLinks).toEqual(['Practice', 'Ear training', 'Theory', 'Tests']);

    const appendixLink = container.querySelector('a[href="/theory/arpeggios"]')!;
    expect(appendixLink).not.toBeNull();
    click(appendixLink);
    expect(window.location.pathname).toBe('/theory/arpeggios');
    expect(text()).toContain('Arpeggio appendix');
    expect(container.querySelectorAll('#openTriads, #neckAndSevenths, #soloing')).toHaveLength(3);

    click(container.querySelector('button[lang="vi"]')!);
    expect(text()).toContain('Phụ lục arpeggio');
  });

  it('navigates from session 1 appendix card to open-em-e, compares Em and E, and links back', () => {
    const { player, plucked } = fakePlayer();
    render('/theory/s/major-or-minor', player);
    const link = container.querySelector(
      '#play .session-appendix a[href="/theory/arpeggios/open-em-e?from=major-or-minor"]',
    )!;
    expect(link).not.toBeNull();
    click(link);
    expect(window.location.pathname).toBe('/theory/arpeggios/open-em-e');

    // Em: string 3 open (G3 = MIDI 55)
    click(container.querySelector('#fretboard .dot[aria-label*="fret 0, string 3"]')!);
    expect(plucked.at(-1)).toBe(55);

    // Switch to E: string 3 fret 1 (G#3 = MIDI 56)
    const eBtn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('E ('),
    )!;
    click(eBtn);
    click(container.querySelector('#fretboard .dot[aria-label*="fret 1, string 3"]')!);
    expect(plucked.at(-1)).toBe(56);

    // Back-to-session link returns to Session 1
    const back = container.querySelector('a.back[href="/theory/s/major-or-minor"]')!;
    expect(back).not.toBeNull();
    click(back);
    expect(window.location.pathname).toBe('/theory/s/major-or-minor');
  });

  it('navigates from session 11 appendix card to open-am-c, shows muted string 6 and 5-string Am/C tab', () => {
    render('/theory/s/minor-keys');
    const link = container.querySelector(
      '#play .session-appendix a[href="/theory/arpeggios/open-am-c?from=minor-keys"]',
    )!;
    expect(link).not.toBeNull();
    click(link);
    expect(window.location.pathname).toBe('/theory/arpeggios/open-am-c');
    expect(container.querySelector('#fretboard .mutex')?.textContent).toBe('×');
    expect(container.querySelectorAll('#pattern .tabnum')).toHaveLength(5);

    const cBtn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('C ('),
    )!;
    click(cBtn);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 5: 3', 'String 4: 2', 'String 3: 0', 'String 2: 1', 'String 1: 0']);
    expect(container.querySelector('#backing .bars')?.textContent).toContain('Am');
    expect(container.querySelector('#backing .bars')?.textContent).toContain('G');
  });

  it('navigates from session 5 appendix card to open-g-d and switches between 6-string G and 4-string D', () => {
    render('/theory/s/chord-family');
    const link = container.querySelector(
      '#play .session-appendix a[href="/theory/arpeggios/open-g-d?from=chord-family"]',
    )!;
    expect(link).not.toBeNull();
    click(link);
    expect(window.location.pathname).toBe('/theory/arpeggios/open-g-d');
    expect(container.querySelectorAll('#fretboard .mutex')).toHaveLength(0);
    expect(container.querySelectorAll('#pattern .tabnum')).toHaveLength(6);

    const dBtn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('D ('),
    )!;
    click(dBtn);
    expect(container.querySelectorAll('#fretboard .mutex')).toHaveLength(2);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 4: 0', 'String 3: 2', 'String 2: 3', 'String 1: 2']);
    expect(container.querySelector('#backing .bars')?.textContent).toContain('G');
    expect(container.querySelector('#backing .bars')?.textContent).toContain('D');
  });

  it('navigates from session 10 appendix card to open-pop-flow, renders 4-bar tab with bar lines, and plays accented bar starts', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, clicks } = fakePlayer();
      render('/theory/s/the-six-chord', player);
      const link = container.querySelector(
        '#play .session-appendix a[href="/theory/arpeggios/open-pop-flow?from=the-six-chord"]',
      )!;
      expect(link).not.toBeNull();
      click(link);
      expect(window.location.pathname).toBe('/theory/arpeggios/open-pop-flow');

      // 4 bars (G | C | D | Em) with 3 bar lines and 16 quarter notes
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(3);
      expect(container.querySelectorAll('#pattern .tabnum')).toHaveLength(16);

      // Start clock and verify beat 1 of bar 1 and bar 2 are accented (76 BPM ≈ 789ms/beat)
      const startBtn = [...container.querySelectorAll('#pattern button')].find(
        (b) => b.textContent === 'Start',
      )!;
      click(startBtn);
      act(() => vi.advanceTimersByTime(4_200));
      expect(clicks.slice(0, 5)).toEqual([true, false, false, false, true]);

      // Switching to D (V) shows its open shape with 2 muted bass strings
      const dBtn = [...container.querySelectorAll('#fretboard button')].find((b) =>
        b.textContent?.startsWith('D ('),
      )!;
      click(dBtn);
      expect(container.querySelectorAll('#fretboard .mutex')).toHaveLength(2);
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Em');
    } finally {
      vi.useRealTimers();
    }
  });

  it('navigates from session 14 appendix card to top-major-triad-root and shifts the shape across the neck', () => {
    render('/theory/s/barre-chords');
    const link = container.querySelector(
      '#play .session-appendix a[href="/theory/arpeggios/top-major-triad-root?from=barre-chords"]',
    )!;
    expect(link).not.toBeNull();
    click(link);
    expect(window.location.pathname).toBe('/theory/arpeggios/top-major-triad-root');
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 3: 5', 'String 2: 5', 'String 1: 3']);

    const dBtn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('D ('),
    )!;
    click(dBtn);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 3: 7', 'String 2: 7', 'String 1: 5']);

    expect(container.querySelector('#backing .bars')?.textContent).toContain('C');
    const aKeyBtn = [...container.querySelectorAll('#backing button')].find(
      (b) => b.textContent === 'A',
    )!;
    click(aKeyBtn);
    expect(container.querySelector('#backing .bars')?.textContent).toContain('E');
  });

  it('navigates from session 11 appendix card to top-minor-triad-root and switches between fret-5 Cm and open-string Am', () => {
    render('/theory/s/minor-keys');
    const link = container.querySelector(
      '#play .session-appendix a[href="/theory/arpeggios/top-minor-triad-root?from=minor-keys"]',
    )!;
    expect(link).not.toBeNull();
    click(link);
    expect(window.location.pathname).toBe('/theory/arpeggios/top-minor-triad-root');
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 3: 5', 'String 2: 4', 'String 1: 3']);

    const amBtn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('Am ('),
    )!;
    click(amBtn);
    expect(container.querySelectorAll('#fretboard .mutex')).toHaveLength(3);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 3: 2', 'String 2: 1', 'String 1: 0']);

    expect(container.querySelector('#backing .bars')?.textContent).toContain('Em');
    const dKeyBtn = [...container.querySelectorAll('#backing button')].find(
      (b) => b.textContent === 'D',
    )!;
    click(dKeyBtn);
    expect(container.querySelector('#backing .bars')?.textContent).toContain('Gm');
  });

  it('navigates from session 14 appendix card to top-major-triad-inversions and isolates each inversion', () => {
    render('/theory/s/barre-chords');
    const link = container.querySelector(
      '#play .session-appendix a[href="/theory/arpeggios/top-major-triad-inversions?from=barre-chords"]',
    )!;
    expect(link).not.toBeNull();
    click(link);
    expect(window.location.pathname).toBe('/theory/arpeggios/top-major-triad-inversions');

    // 3 positions in 3 bars (2 bar lines, 9 notes) and 3 blue root dots on strings 3, 1, 2
    expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(2);
    expect(container.querySelectorAll('#pattern .tabnum')).toHaveLength(9);
    expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(3);

    const inv1Btn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('Inversion 1'),
    )!;
    click(inv1Btn);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 3: 9', 'String 2: 8', 'String 1: 8']);

    const inv2Btn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('Inversion 2'),
    )!;
    click(inv2Btn);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 3: 12', 'String 2: 13', 'String 1: 12']);

    expect(container.querySelector('#backing .bars')?.textContent).toContain('F');
    const gKeyBtn = [...container.querySelectorAll('#backing button')].find(
      (b) => b.textContent === 'G',
    )!;
    click(gKeyBtn);
    expect(container.querySelector('#backing .bars')?.textContent).toContain('D');
  });

  it('navigates from session 14 appendix card to top-minor-triad-inversions and isolates each minor inversion', () => {
    render('/theory/s/barre-chords');
    const link = container.querySelector(
      '#play .session-appendix a[href="/theory/arpeggios/top-minor-triad-inversions?from=barre-chords"]',
    )!;
    expect(link).not.toBeNull();
    click(link);
    expect(window.location.pathname).toBe('/theory/arpeggios/top-minor-triad-inversions');

    // 3 minor positions in 3 bars (2 bar lines, 9 notes)
    expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(2);
    expect(container.querySelectorAll('#pattern .tabnum')).toHaveLength(9);

    const inv1Btn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('Inversion 1'),
    )!;
    click(inv1Btn);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 3: 8', 'String 2: 8', 'String 1: 8']);

    const inv2Btn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('Inversion 2'),
    )!;
    click(inv2Btn);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 3: 12', 'String 2: 13', 'String 1: 11']);

    expect(container.querySelector('#backing .bars')?.textContent).toContain('Gm');
    const eKeyBtn = [...container.querySelectorAll('#backing button')].find(
      (b) => b.textContent === 'E',
    )!;
    click(eKeyBtn);
    expect(container.querySelector('#backing .bars')?.textContent).toContain('Bm');
  });

  it('navigates from session 19 appendix card to single-string-triads and switches strings and major/minor', () => {
    render('/theory/s/octave-shapes');
    const link = container.querySelector(
      '#play .session-appendix a[href="/theory/arpeggios/single-string-triads?from=octave-shapes"]',
    )!;
    expect(link).not.toBeNull();
    click(link);
    expect(window.location.pathname).toBe('/theory/arpeggios/single-string-triads');

    // E on string 1: 5 muted strings, 4 notes (0 - 4 - 7 - 12)
    expect(container.querySelectorAll('#fretboard .mutex')).toHaveLength(5);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 1: 0', 'String 1: 4', 'String 1: 7', 'String 1: 12']);

    const emBtn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('Em '),
    )!;
    click(emBtn);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 1: 0', 'String 1: 3', 'String 1: 7', 'String 1: 12']);

    const cmBtn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('Cm '),
    )!;
    click(cmBtn);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual(['String 2: 1', 'String 2: 4', 'String 2: 8', 'String 2: 13']);

    expect(container.querySelector('#backing .bars')?.textContent).toContain('F');
    const aKeyBtn = [...container.querySelectorAll('#backing button')].find(
      (b) => b.textContent === 'A',
    )!;
    click(aKeyBtn);
    expect(container.querySelector('#backing .bars')?.textContent).toContain('D');
  });

  it('navigates from session 19 appendix card to two-octave-major-e, shifts E shape, and reverses direction', () => {
    render('/theory/s/octave-shapes');
    const link = container.querySelector(
      '#play .session-appendix a[href="/theory/arpeggios/two-octave-major-e?from=octave-shapes"]',
    )!;
    expect(link).not.toBeNull();
    click(link);
    expect(window.location.pathname).toBe('/theory/arpeggios/two-octave-major-e');

    // G major E shape across all 6 strings: 3 root dots (strings 6, 4, 1) and no muted strings
    expect(container.querySelectorAll('#fretboard .mutex')).toHaveLength(0);
    expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(3);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual([
      'String 6: 3',
      'String 5: 2',
      'String 5: 5',
      'String 4: 5',
      'String 3: 4',
      'String 2: 3',
      'String 1: 3',
    ]);

    // Shift E shape to A (fret 5) and C (fret 8), then reverse direction
    const aBtn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('A '),
    )!;
    click(aBtn);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual([
      'String 6: 5',
      'String 5: 4',
      'String 5: 7',
      'String 4: 7',
      'String 3: 6',
      'String 2: 5',
      'String 1: 5',
    ]);

    const downBtn = [...container.querySelectorAll('#pattern button')].find(
      (b) => b.textContent === 'Down',
    )!;
    click(downBtn);
    expect(container.querySelector('#pattern .tabnum')?.getAttribute('aria-label')).toBe(
      'String 1: 5',
    );

    // Backing I–IV–V–I in G (D) shifts to C (F)
    expect(container.querySelector('#backing .bars')?.textContent).toContain('D');
    const cKeyBtn = [...container.querySelectorAll('#backing button')].find(
      (b) => b.textContent === 'C',
    )!;
    click(cKeyBtn);
    expect(container.querySelector('#backing .bars')?.textContent).toContain('F');
  });

  it('navigates from session 17 appendix card to two-octave-minor-e, shows box 1 scale context, switches variants/keys, and reverses direction', () => {
    render('/theory/s/minor-pentatonic-box');
    const link = container.querySelector(
      '#play .session-appendix a[href="/theory/arpeggios/two-octave-minor-e?from=minor-pentatonic-box"]',
    )!;
    expect(link).not.toBeNull();
    click(link);
    expect(window.location.pathname).toBe('/theory/arpeggios/two-octave-minor-e');

    // Am box 1: 3 root dots, 5 dimmed pentatonic context dots, no muted strings, Scale note legend
    expect(container.querySelectorAll('#fretboard .mutex')).toHaveLength(0);
    expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(3);
    expect(container.querySelectorAll('#fretboard .dot.dim')).toHaveLength(5);
    expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Scale note');
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual([
      'String 6: 5',
      'String 6: 8',
      'String 5: 7',
      'String 4: 7',
      'String 3: 5',
      'String 2: 5',
      'String 1: 5',
    ]);

    // Switch to Em (fret 0) and Gm (fret 3) with note-name labels (B♭)
    const emBtn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('Em '),
    )!;
    click(emBtn);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual([
      'String 6: 0',
      'String 6: 3',
      'String 5: 2',
      'String 4: 2',
      'String 3: 0',
      'String 2: 0',
      'String 1: 0',
    ]);

    const gmBtn = [...container.querySelectorAll('#fretboard button')].find((b) =>
      b.textContent?.startsWith('Gm '),
    )!;
    click(gmBtn);
    const notesBtn = [...container.querySelectorAll('#fretboard button')].find(
      (b) => b.textContent === 'Notes',
    )!;
    click(notesBtn);
    expect(container.querySelector('#fretboard .dot[aria-label^="B♭, fret 6, string 6"]')).not.toBeNull();

    const downBtn = [...container.querySelectorAll('#pattern button')].find(
      (b) => b.textContent === 'Down',
    )!;
    click(downBtn);
    expect(container.querySelector('#pattern .tabnum')?.getAttribute('aria-label')).toBe(
      'String 1: 3',
    );

    // Backing i–iv–v–i in Am (Dm) shifts to Gm (Cm)
    expect(container.querySelector('#backing .bars')?.textContent).toContain('Dm');
    const gKeyBtn = [...container.querySelectorAll('#backing button')].find(
      (b) => b.textContent === 'G',
    )!;
    click(gKeyBtn);
    expect(container.querySelector('#backing .bars')?.textContent).toContain('Cm');

    click(container.querySelector('button[lang="vi"]')!);
    expect(container.querySelector('h1')?.textContent).toBe(
      'Minor triad 2 quãng 8 — E shape (khớp minor pentatonic box 1)',
    );
    expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Nốt của scale');
  });

  it('navigates from session 20 appendix card to two-octave-triads-a-c, compares A/C major and minor shapes, and switches mixed backing keys', () => {
    render('/theory/s/five-boxes-and-sequences');
    const link = container.querySelector(
      '#play .session-appendix a[href="/theory/arpeggios/two-octave-triads-a-c?from=five-boxes-and-sequences"]',
    )!;
    expect(link).not.toBeNull();
    click(link);
    expect(window.location.pathname).toBe('/theory/arpeggios/two-octave-triads-a-c');
    expect(localStorage.getItem(SESSIONS_STORAGE_KEY)).toBeNull();

    // C · A shape (fret 3): 3 blue root dots on strings 5, 3, 1 across 5-string tab
    expect(container.querySelectorAll('#fretboard .mutex')).toHaveLength(0);
    expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(3);
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual([
      'String 5: 3',
      'String 5: 7',
      'String 4: 5',
      'String 3: 5',
      'String 2: 5',
      'String 1: 3',
      'String 1: 8',
    ]);

    const variantBtn = (prefix: string) =>
      [...container.querySelectorAll('#fretboard button')].find((b) =>
        b.textContent?.startsWith(prefix),
      )!;

    click(variantBtn('D ·'));
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual([
      'String 5: 5',
      'String 4: 4',
      'String 3: 2',
      'String 2: 3',
      'String 1: 2',
      'String 1: 5',
      'String 1: 10',
    ]);

    click(variantBtn('Dm ·'));
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual([
      'String 5: 5',
      'String 5: 8',
      'String 4: 7',
      'String 3: 7',
      'String 2: 6',
      'String 1: 5',
      'String 1: 10',
    ]);

    click(variantBtn('Am ·'));
    expect(
      [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
    ).toEqual([
      'String 5: 12',
      'String 4: 10',
      'String 3: 9',
      'String 2: 10',
      'String 1: 8',
      'String 1: 12',
      'String 1: 17',
    ]);

    const downBtn = [...container.querySelectorAll('#pattern button')].find(
      (b) => b.textContent === 'Down',
    )!;
    click(downBtn);
    expect(container.querySelector('#pattern .tabnum')?.getAttribute('aria-label')).toBe(
      'String 1: 17',
    );

    // Backing track switches cleanly across major (C, D) and minor (Am, Dm) keys
    const backingBtn = (label: string) =>
      [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
    expect(container.querySelector('#backing .bars')?.textContent).toContain('F');
    click(backingBtn('D'));
    expect(container.querySelector('#backing .bars')?.textContent).toContain('A');
    click(backingBtn('Am'));
    expect(container.querySelector('#backing .bars')?.textContent).toContain('Dm');
    click(backingBtn('Dm'));
    expect(container.querySelector('#backing .bars')?.textContent).toContain('Gm');

    click(container.querySelector('button[lang="vi"]')!);
    expect(container.querySelector('h1')?.textContent).toBe(
      'Triad 2 quãng 8 — A shape và C shape (root dây 5)',
    );
  });

  it('navigates from session 12 and 21 appendix cards to dom7-one-octave, compares A7 vs A triad, swings Shuffle, and switches backing keys', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/seventh-chords', player);
      const link = container.querySelector(
        '#play .session-appendix a[href="/theory/arpeggios/dom7-one-octave?from=seventh-chords"]',
      )!;
      expect(link).not.toBeNull();
      click(link);
      expect(window.location.pathname).toBe('/theory/arpeggios/dom7-one-octave');
      expect(localStorage.getItem(SESSIONS_STORAGE_KEY)).toBeNull();
      expect(container.querySelector('a.back[href="/theory/s/seventh-chords"]')).not.toBeNull();

      // Default A7: 2 blue root dots (strings 6 & 4), 1 amber ♭7 dot, 5-note tab
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('♭7');
      expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(2);
      expect(container.querySelectorAll('#fretboard .dot.homeMajor')).toHaveLength(1);
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('7th / ♭7');
      expect(
        [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
      ).toEqual([
        'String 6: 5',
        'String 5: 4',
        'String 5: 7',
        'String 4: 5',
        'String 4: 7',
      ]);

      // Switch to A triad to compare directly without ♭7
      const triadBtn = [...container.querySelectorAll('#fretboard button')].find((b) =>
        b.textContent?.startsWith('A triad'),
      )!;
      click(triadBtn);
      expect(container.querySelectorAll('#fretboard .dot.homeMajor')).toHaveLength(0);
      expect(container.querySelector('#fretboard .legend')?.textContent).not.toContain('7th / ♭7');
      expect(
        [...container.querySelectorAll('#pattern .tabnum')].map((el) => el.getAttribute('aria-label')),
      ).toEqual(['String 6: 5', 'String 5: 4', 'String 5: 7', 'String 4: 7']);

      // Back to A7, verify Down direction and 4/4 straight vs Shuffle eighth-note lengths
      const a7Btn = [...container.querySelectorAll('#fretboard button')].find((b) =>
        b.textContent?.startsWith('A7 '),
      )!;
      click(a7Btn);
      const patternBtn = (label: string) =>
        [...container.querySelectorAll('#pattern button')].find((b) => b.textContent === label)!;
      click(patternBtn('Down'));
      expect(container.querySelector('#pattern .tabnum')?.getAttribute('aria-label')).toBe(
        'String 4: 7',
      );
      click(patternBtn('Up'));

      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      expect(plucks.length).toBeGreaterThanOrEqual(2);
      expect(plucks[0]!.length).toBeCloseTo(plucks[1]!.length!, 4);
      click(patternBtn('Stop'));

      click(patternBtn('Shuffle'));
      const beforeShuffle = plucks.length;
      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      const shufflePlucks = plucks.slice(beforeShuffle);
      expect(shufflePlucks.length).toBeGreaterThanOrEqual(2);
      expect(shufflePlucks[0]!.length).toBeGreaterThan(shufflePlucks[1]!.length! * 1.8);
      click(patternBtn('Stop'));

      // Backing track switches across A, E, G, D
      const backingBtn = (label: string) =>
        [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
      expect(container.querySelector('#backing .bars')?.textContent).toContain('A7');
      click(backingBtn('E'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('B7');
      click(backingBtn('G'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('C7');
      click(backingBtn('D'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('G7');

      // Vietnamese title & Session 21 appendix link
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe(
        'Dominant 7 arpeggio — 1 quãng 8 (1–3–5–♭7)',
      );
      act(() => root.unmount());
      root = createRoot(container);
      render('/theory/s/shuffle-and-twelve-bar', player);
      expect(
        container.querySelector(
          '#play .session-appendix a[href="/theory/arpeggios/dom7-one-octave?from=shuffle-and-twelve-bar"]',
        ),
      ).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('navigates from session 21 appendix card to dom7-two-octaves, switches E and A shapes, runs up/down/upDown with shuffle, and switches backing keys', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/shuffle-and-twelve-bar', player);
      const link = container.querySelector(
        '#play .session-appendix a[href="/theory/arpeggios/dom7-two-octaves?from=shuffle-and-twelve-bar"]',
      )!;
      expect(link).not.toBeNull();
      click(link);
      expect(window.location.pathname).toBe('/theory/arpeggios/dom7-two-octaves');
      expect(localStorage.getItem(SESSIONS_STORAGE_KEY)).toBeNull();
      expect(
        container.querySelector('a.back[href="/theory/s/shuffle-and-twelve-bar"]'),
      ).not.toBeNull();

      // Default A7 · E shape (fret 5): 3 blue root dots, 2 amber ♭7 dots, 9-note tab
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('♭7');
      expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(3);
      expect(container.querySelectorAll('#fretboard .dot.homeMajor')).toHaveLength(2);
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('7th / ♭7');
      expect(
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        ),
      ).toEqual([
        'String 6: 5',
        'String 5: 4',
        'String 5: 7',
        'String 4: 5',
        'String 4: 7',
        'String 3: 6',
        'String 2: 5',
        'String 2: 8',
        'String 1: 5',
      ]);

      const variantBtn = (prefix: string) =>
        [...container.querySelectorAll('#fretboard button')].find((b) =>
          b.textContent?.startsWith(prefix),
        )!;

      // Switch to D7 · A shape (fret 5)
      click(variantBtn('D7 ·'));
      expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(3);
      expect(container.querySelectorAll('#fretboard .dot.homeMajor')).toHaveLength(2);
      expect(
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        ),
      ).toEqual([
        'String 5: 5',
        'String 5: 9',
        'String 4: 7',
        'String 3: 5',
        'String 3: 7',
        'String 2: 7',
        'String 1: 5',
        'String 1: 8',
        'String 1: 10',
      ]);

      // Switch to G7 · E shape (fret 3) and A7 · A shape (fret 12)
      click(variantBtn('G7 ·'));
      expect(
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        ),
      ).toEqual([
        'String 6: 3',
        'String 5: 2',
        'String 5: 5',
        'String 4: 3',
        'String 4: 5',
        'String 3: 4',
        'String 2: 3',
        'String 2: 6',
        'String 1: 3',
      ]);

      click(variantBtn('A7 · A shape'));
      expect(
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        ),
      ).toEqual([
        'String 5: 12',
        'String 5: 16',
        'String 4: 14',
        'String 3: 12',
        'String 3: 14',
        'String 2: 14',
        'String 1: 12',
        'String 1: 15',
        'String 1: 17',
      ]);

      // Direction Up / Down / Up–down and straight vs Shuffle playback
      const patternBtn = (label: string) =>
        [...container.querySelectorAll('#pattern button')].find((b) => b.textContent === label)!;
      click(patternBtn('Down'));
      expect(container.querySelector('#pattern .tabnum')?.getAttribute('aria-label')).toBe(
        'String 1: 17',
      );
      click(patternBtn('Up–down'));
      expect(container.querySelectorAll('#pattern .tabnum')).toHaveLength(17);
      click(patternBtn('Up'));

      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      expect(plucks.length).toBeGreaterThanOrEqual(2);
      expect(plucks[0]!.length).toBeCloseTo(plucks[1]!.length!, 4);
      click(patternBtn('Stop'));

      click(patternBtn('Shuffle'));
      const beforeShuffle = plucks.length;
      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      const shufflePlucks = plucks.slice(beforeShuffle);
      expect(shufflePlucks.length).toBeGreaterThanOrEqual(2);
      expect(shufflePlucks[0]!.length).toBeGreaterThan(shufflePlucks[1]!.length! * 1.8);
      click(patternBtn('Stop'));

      // Backing track switches across A, G, D
      const backingBtn = (label: string) =>
        [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
      expect(container.querySelector('#backing .bars')?.textContent).toContain('A7');
      click(backingBtn('G'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('C7');
      click(backingBtn('D'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('G7');

      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe(
        'Dominant 7 arpeggio — 2 quãng 8 (E shape và A shape)',
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it('navigates from session 21 and 25 appendix cards to blues-12-bar-dom7, switches I7/IV7/V7 shapes, plays 12-bar shuffle tab, and transposes backing', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/shuffle-and-twelve-bar', player);
      const link21 = container.querySelector(
        '#play .session-appendix a[href="/theory/arpeggios/blues-12-bar-dom7?from=shuffle-and-twelve-bar"]',
      )!;
      expect(link21).not.toBeNull();
      click(link21);
      expect(window.location.pathname).toBe('/theory/arpeggios/blues-12-bar-dom7');
      expect(localStorage.getItem(SESSIONS_STORAGE_KEY)).toBeNull();

      // Default 12-bar blues variant: 12 bars (11 bar lines), 96 eighth notes switching I7 -> IV7 -> V7
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(11);
      const tabLabels = () =>
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        );
      const labels = tabLabels();
      expect(labels).toHaveLength(96);
      expect(labels[0]).toBe('String 6: 5'); // Bar 1: A7 (I7, E shape)
      expect(labels[32]).toBe('String 5: 5'); // Bar 5: D7 (IV7, A shape)
      expect(labels[64]).toBe('String 5: 7'); // Bar 9: E7 (V7, A shape)

      // Shuffle is the default feel on load
      const patternBtn = (label: string) =>
        [...container.querySelectorAll('#pattern button')].find((b) => b.textContent === label)!;
      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      expect(plucks.length).toBeGreaterThanOrEqual(2);
      expect(plucks[0]!.length).toBeGreaterThan(plucks[1]!.length! * 1.8);
      click(patternBtn('Stop'));

      // Switch through the 3 individual shapes in the same neck region
      const variantBtn = (prefix: string) =>
        [...container.querySelectorAll('#fretboard button')].find((b) =>
          b.textContent?.startsWith(prefix),
        )!;
      click(variantBtn('A7 ·'));
      expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(3);
      expect(container.querySelectorAll('#fretboard .dot.homeMajor')).toHaveLength(2);
      expect(tabLabels()[0]).toBe('String 6: 5');

      click(variantBtn('D7 ·'));
      expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(3);
      expect(container.querySelectorAll('#fretboard .dot.homeMajor')).toHaveLength(2);
      expect(tabLabels()[0]).toBe('String 5: 5');

      click(variantBtn('E7 ·'));
      expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(3);
      expect(container.querySelectorAll('#fretboard .dot.homeMajor')).toHaveLength(2);
      expect(tabLabels()[0]).toBe('String 5: 7');

      click(patternBtn('Down'));
      expect(tabLabels()[0]).toBe('String 1: 12');
      click(patternBtn('Up–down'));
      expect(tabLabels()).toHaveLength(17);

      // Backing track switches across A, E, G
      const backingBtn = (label: string) =>
        [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
      expect(container.querySelector('#backing .bars')?.textContent).toContain('E7');
      click(backingBtn('E'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('B7');
      click(backingBtn('G'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('C7');

      // Vietnamese copy & Session 25 appendix link
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe(
        '12-bar blues với I7 – IV7 – V7 arpeggio',
      );
      act(() => root.unmount());
      root = createRoot(container);
      render('/theory/s/first-blues-licks', player);
      expect(
        container.querySelector(
          '#play .session-appendix a[href="/theory/arpeggios/blues-12-bar-dom7?from=first-blues-licks"]',
        ),
      ).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('navigates from session 28 and 29 appendix cards to maj7-and-m7-arpeggios, compares maj7 vs m7, runs up/down/upDown, and transposes ii7-V7-Imaj7 backing', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/chord-tones-in-the-box', player);
      const link28 = container.querySelector(
        '#play .session-appendix a[href="/theory/arpeggios/maj7-and-m7-arpeggios?from=chord-tones-in-the-box"]',
      )!;
      expect(link28).not.toBeNull();
      click(link28);
      expect(window.location.pathname).toBe('/theory/arpeggios/maj7-and-m7-arpeggios');
      expect(localStorage.getItem(SESSIONS_STORAGE_KEY)).toBeNull();
      expect(
        container.querySelector('a.back[href="/theory/s/chord-tones-in-the-box"]'),
      ).not.toBeNull();

      // Default Cmaj7 · E shape (fret 8): 3 and 7 labels, 3 blue root dots, 2 amber 7th dots, 9-note tab
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('Cmaj7');
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('7');
      expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(3);
      expect(container.querySelectorAll('#fretboard .dot.homeMajor')).toHaveLength(2);
      const dotTexts = () =>
        [...container.querySelectorAll('#fretboard .dot:not(.dim) text')].map(
          (el) => el.textContent,
        );
      expect(dotTexts()).toContain('3');
      expect(dotTexts()).toContain('7');
      const tabLabels = () =>
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        );
      expect(tabLabels()).toEqual([
        'String 6: 8',
        'String 5: 7',
        'String 5: 10',
        'String 4: 9',
        'String 4: 10',
        'String 3: 9',
        'String 2: 8',
        'String 1: 7',
        'String 1: 8',
      ]);

      const variantBtn = (prefix: string) =>
        [...container.querySelectorAll('#fretboard button')].find((b) =>
          b.textContent?.startsWith(prefix),
        )!;

      // Switch to Cm7 · E shape (fret 8): 3 and 7 drop to ♭3 and ♭7
      click(variantBtn('Cm7 ·'));
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('♭7');
      expect(dotTexts()).toContain('♭3');
      expect(dotTexts()).toContain('♭7');
      expect(tabLabels()).toEqual([
        'String 6: 8',
        'String 6: 11',
        'String 5: 10',
        'String 4: 8',
        'String 4: 10',
        'String 3: 8',
        'String 2: 8',
        'String 2: 11',
        'String 1: 8',
      ]);

      // Switch to Am7 · E shape (box 1): includes dimmed pentatonic context dots
      click(variantBtn('Am7 ·'));
      expect(container.querySelectorAll('#fretboard .dot.dim').length).toBeGreaterThan(0);
      expect(tabLabels()[0]).toBe('String 6: 5');

      // Switch to A-shape Cmaj7 and Dm7
      click(variantBtn('Cmaj7 · A'));
      expect(tabLabels()[0]).toBe('String 5: 3');
      click(variantBtn('Dm7 ·'));
      expect(tabLabels()[0]).toBe('String 5: 5');

      // Direction Up / Down / Up–down and playback start/stop
      const patternBtn = (label: string) =>
        [...container.querySelectorAll('#pattern button')].find((b) => b.textContent === label)!;
      click(patternBtn('Down'));
      expect(tabLabels()[0]).toBe('String 1: 10');
      click(patternBtn('Up–down'));
      expect(tabLabels()).toHaveLength(17);
      click(patternBtn('Up'));

      const beforePlay = plucks.length;
      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      expect(plucks.length).toBeGreaterThan(beforePlay);
      click(patternBtn('Stop'));
      const afterStop = plucks.length;
      act(() => vi.advanceTimersByTime(1000));
      expect(plucks.length).toBe(afterStop);

      // Part 4 BackingTrack: ii7–V7–Imaj7 in C, G, and F
      const backingBtn = (label: string) =>
        [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Dm7');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Cmaj7');
      click(backingBtn('G'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Am7');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Gmaj7');
      click(backingBtn('F'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Gm7');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Fmaj7');

      // Vietnamese title & Session 29 appendix link
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe(
        'Major 7 và minor 7 arpeggio (1–3–5–7 và 1–♭3–5–♭7)',
      );
      act(() => root.unmount());
      root = createRoot(container);
      render('/theory/s/guide-tones', player);
      expect(
        container.querySelector(
          '#play .session-appendix a[href="/theory/arpeggios/maj7-and-m7-arpeggios?from=guide-tones"]',
        ),
      ).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('navigates from session 28 appendix card to start-on-third-fifth, highlights start degrees 1/3/5, reorders up/down/upDown, and transposes pop/rock backing', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/chord-tones-in-the-box', player);
      const link = container.querySelector(
        '#play .session-appendix a[href="/theory/arpeggios/start-on-third-fifth?from=chord-tones-in-the-box"]',
      )!;
      expect(link).not.toBeNull();
      click(link);
      expect(window.location.pathname).toBe('/theory/arpeggios/start-on-third-fifth');
      expect(localStorage.getItem(SESSIONS_STORAGE_KEY)).toBeNull();
      expect(
        container.querySelector('a.back[href="/theory/s/chord-tones-in-the-box"]'),
      ).not.toBeNull();

      // Default G · E shape (frets 2-5): 3 root dots, 5 dimmed pentatonic dots, root-first tab
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('G');
      expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(3);
      expect(container.querySelectorAll('#fretboard .dot.target')).toHaveLength(0);
      expect(container.querySelectorAll('#fretboard .dot.dim')).toHaveLength(5);
      const tabLabels = () =>
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        );
      expect(tabLabels()).toEqual([
        'String 6: 3',
        'String 5: 2',
        'String 5: 5',
        'String 4: 5',
        'String 3: 4',
        'String 2: 3',
        'String 1: 3',
      ]);

      const patternBtn = (label: string) =>
        [...container.querySelectorAll('#pattern button')].find((b) => b.textContent === label)!;

      // Start on 3rd: highlights 3rd dots in amber, adds Start note legend, starts tab on 3rd
      click(patternBtn('3rd'));
      expect(container.querySelectorAll('#fretboard .dot.target')).toHaveLength(2);
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Start note');
      expect(tabLabels()).toEqual([
        'String 5: 2',
        'String 5: 5',
        'String 4: 5',
        'String 3: 4',
        'String 2: 3',
        'String 1: 3',
      ]);
      click(patternBtn('Down'));
      expect(tabLabels()).toEqual([
        'String 1: 3',
        'String 2: 3',
        'String 3: 4',
        'String 4: 5',
        'String 5: 5',
        'String 5: 2',
      ]);
      click(patternBtn('Up–down'));
      expect(tabLabels()).toHaveLength(11);

      // Start on 5th: highlights 5th dots, starts tab on 5th in Up and reverses in Down
      click(patternBtn('5th'));
      expect(container.querySelectorAll('#fretboard .dot.target')).toHaveLength(2);
      click(patternBtn('Up'));
      expect(tabLabels()[0]).toBe('String 5: 5');
      click(patternBtn('Down'));
      expect(tabLabels().at(-1)).toBe('String 5: 5');

      // Switch to Am · box 1 (frets 5-8): ♭3 formula and 3 ♭3 start dots highlighted
      const variantBtn = (prefix: string) =>
        [...container.querySelectorAll('#fretboard button')].find((b) =>
          b.textContent?.startsWith(prefix),
        )!;
      click(variantBtn('Am ·'));
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('♭3');
      click(patternBtn('3rd'));
      expect(container.querySelectorAll('#fretboard .dot.target')).toHaveLength(3);
      expect(tabLabels().at(-1)).toBe('String 6: 8');
      click(patternBtn('Up'));
      expect(tabLabels()[0]).toBe('String 6: 8');

      // Playback start and stop
      const beforePlay = plucks.length;
      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      expect(plucks.length).toBeGreaterThan(beforePlay);
      click(patternBtn('Stop'));
      const afterStop = plucks.length;
      act(() => vi.advanceTimersByTime(1000));
      expect(plucks.length).toBe(afterStop);

      // Part 4 BackingTrack: pop/rock progression across G, C, and Am
      const backingBtn = (label: string) =>
        [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Em');
      click(backingBtn('C'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('F');
      click(backingBtn('Am'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Dm');

      // Vietnamese labels
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe(
        'Đổi nốt xuất phát: bắt đầu từ bậc 3 và bậc 5',
      );
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Nốt xuất phát');
      expect(container.querySelector('#pattern')?.textContent).toContain('Bậc 3');
      expect(container.querySelector('#pattern')?.textContent).toContain('Bậc 5');
    } finally {
      vi.useRealTimers();
    }
  });

  it('navigates from session 28 appendix card to in-position-i-iv-v, overlays I/IV/V in frets 2–5, switches start degrees and directions, and transposes I–IV–V backing', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/chord-tones-in-the-box', player);
      const link = container.querySelector(
        '#play .session-appendix a[href="/theory/arpeggios/in-position-i-iv-v?from=chord-tones-in-the-box"]',
      )!;
      expect(link).not.toBeNull();
      click(link);
      expect(window.location.pathname).toBe('/theory/arpeggios/in-position-i-iv-v');
      expect(localStorage.getItem(SESSIONS_STORAGE_KEY)).toBeNull();
      expect(
        container.querySelector('a.back[href="/theory/s/chord-tones-in-the-box"]'),
      ).not.toBeNull();

      // Default 4-bar I–IV–V–I inside frets 2–5: 3 bar lines, 26 notes, 17 unique neck dots
      expect(container.querySelectorAll('#fretboard .dot')).toHaveLength(17);
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(3);
      const tabLabels = () =>
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        );
      expect(tabLabels()).toHaveLength(26);
      expect([tabLabels()[0], tabLabels()[7], tabLabels()[13], tabLabels()[19]]).toEqual([
        'String 6: 3',
        'String 5: 3',
        'String 5: 5',
        'String 6: 3',
      ]);

      const patternBtn = (label: string) =>
        [...container.querySelectorAll('#pattern button')].find((b) => b.textContent === label)!;

      // Start on 3rd and 5th across all 4 bars, plus Down and Up–down
      click(patternBtn('3rd'));
      expect(tabLabels()).toHaveLength(25);
      expect([tabLabels()[0], tabLabels()[6], tabLabels()[11], tabLabels()[19]]).toEqual([
        'String 5: 2',
        'String 4: 2',
        'String 6: 2',
        'String 5: 2',
      ]);

      click(patternBtn('5th'));
      expect(tabLabels()).toHaveLength(24);
      expect([tabLabels()[0], tabLabels()[5], tabLabels()[12], tabLabels()[19]]).toEqual([
        'String 5: 5',
        'String 6: 3',
        'String 6: 5',
        'String 5: 5',
      ]);

      click(patternBtn('Root (1)'));
      click(patternBtn('Down'));
      expect(tabLabels()[0]).toBe('String 1: 3');
      click(patternBtn('Up–down'));
      expect(tabLabels()).toHaveLength(48);
      click(patternBtn('Up'));

      // Playback start and stop
      const beforePlay = plucks.length;
      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      expect(plucks.length).toBeGreaterThan(beforePlay);
      click(patternBtn('Stop'));
      const afterStop = plucks.length;
      act(() => vi.advanceTimersByTime(1000));
      expect(plucks.length).toBe(afterStop);

      // Variant chips isolate I (G), IV (C), V (D) inside the same 4-fret window
      const variantBtn = (prefix: string) =>
        [...container.querySelectorAll('#fretboard button')].find((b) =>
          b.textContent?.startsWith(prefix),
        )!;
      click(variantBtn('IV ·'));
      expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(2);
      expect(tabLabels()[0]).toBe('String 5: 3');

      click(variantBtn('V ·'));
      expect(container.querySelectorAll('#fretboard .dot.home')).toHaveLength(2);
      expect(tabLabels()[0]).toBe('String 5: 5');
      click(variantBtn('Notes'));
      expect(container.querySelector('#fretboard .dot[aria-label^="F♯, fret 4, string 4"]')).not.toBeNull();

      // Part 4 BackingTrack: I–IV–V–I across G, C, and A
      const backingBtn = (label: string) =>
        [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
      expect(container.querySelector('#backing .bars')?.textContent).toContain('D');
      click(backingBtn('C'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('F');
      click(backingBtn('A'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('E');

      // Vietnamese labels
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe(
        'Đổi hợp âm tại chỗ trên vòng I – IV – V trong vùng 4 phím',
      );
      expect(container.querySelector('#pattern')?.textContent).toContain('Xuất phát từ');
      expect(container.querySelector('#pattern')?.textContent).toContain('Bậc 3');
      expect(container.querySelector('#pattern')?.textContent).toContain('Bậc 5');
    } finally {
      vi.useRealTimers();
    }
  });

  it('navigates from session 29 appendix card to voice-leading-up-down, marks bar 1 end and bar 2 start, switches up/down reversals, and transposes I–IV–V backing', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/guide-tones', player);
      const link = container.querySelector(
        '#play .session-appendix a[href="/theory/arpeggios/voice-leading-up-down?from=guide-tones"]',
      )!;
      expect(link).not.toBeNull();
      click(link);
      expect(window.location.pathname).toBe('/theory/arpeggios/voice-leading-up-down');
      expect(localStorage.getItem(SESSIONS_STORAGE_KEY)).toBeNull();
      expect(container.querySelector('a.back[href="/theory/s/guide-tones"]')).not.toBeNull();

      // Default 4-bar I–IV–V–I (G–C–D–G) in frets 2–5: 3 bar lines, 16 quarter notes, common-tone 1→2 mark at 4/5
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(3);
      const tabLabels = () =>
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        );
      expect(tabLabels()).toEqual([
        'String 6: 3',
        'String 5: 2',
        'String 5: 5',
        'String 4: 5',
        'String 4: 5',
        'String 4: 2',
        'String 5: 3',
        'String 6: 3',
        'String 6: 2',
        'String 6: 5',
        'String 5: 5',
        'String 4: 4',
        'String 4: 5',
        'String 5: 5',
        'String 5: 2',
        'String 6: 3',
      ]);
      expect(container.querySelectorAll('#fretboard circle.halo')).toHaveLength(1);
      expect(container.querySelectorAll('#fretboard .dot.target')).toHaveLength(1);
      expect(container.querySelector('#fretboard text.mark')?.textContent).toBe('1→2');
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Bar 1 end (1)');
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Bar 2 start (2)');

      // Switch to Down → up: bar 1 reverses down, bar 2 reverses up from 6/3
      const patternBtn = (label: string) =>
        [...container.querySelectorAll('#pattern button')].find((b) => b.textContent === label)!;
      click(patternBtn('Down → up'));
      expect(tabLabels().slice(0, 8)).toEqual([
        'String 4: 5',
        'String 5: 5',
        'String 5: 2',
        'String 6: 3',
        'String 6: 3',
        'String 5: 3',
        'String 4: 2',
        'String 4: 5',
      ]);
      click(patternBtn('Up → down'));

      // Playback start and stop
      const beforePlay = plucks.length;
      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      expect(plucks.length).toBeGreaterThan(beforePlay);
      click(patternBtn('Stop'));
      const afterStop = plucks.length;
      act(() => vi.advanceTimersByTime(1000));
      expect(plucks.length).toBe(afterStop);

      // Two-chord C → D variant isolates 2 consecutive chords in frets 2–5 with distinct end/start marks and guideline
      const variantBtn = (prefix: string) =>
        [...container.querySelectorAll('#fretboard button')].find((b) =>
          b.textContent?.startsWith(prefix),
        )!;
      click(variantBtn('IV → V'));
      expect(container.querySelectorAll('#fretboard .dot')).toHaveLength(8);
      expect(container.querySelectorAll('#fretboard circle.halo')).toHaveLength(2);
      expect(container.querySelectorAll('#fretboard .dot.target')).toHaveLength(1);
      expect(container.querySelectorAll('#fretboard .guideline')).toHaveLength(1);
      expect([...container.querySelectorAll('#fretboard text.mark')].map((el) => el.textContent)).toEqual([
        '2',
        '1',
      ]);
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(1);
      expect(tabLabels()).toEqual([
        'String 6: 3',
        'String 5: 3',
        'String 4: 2',
        'String 4: 5',
        'String 4: 4',
        'String 5: 5',
        'String 6: 5',
        'String 6: 2',
      ]);

      // Two-chord D → G variant meets on shared D4 (string 2 fret 3), so 1→2 replaces the guideline
      click(variantBtn('V → I'));
      expect(container.querySelectorAll('#fretboard .dot')).toHaveLength(6);
      expect(container.querySelectorAll('#fretboard circle.halo')).toHaveLength(1);
      expect(container.querySelectorAll('#fretboard .dot.target')).toHaveLength(1);
      expect(container.querySelectorAll('#fretboard .guideline')).toHaveLength(0);
      expect(container.querySelector('#fretboard text.mark')?.textContent).toBe('1→2');
      expect(tabLabels()).toEqual([
        'String 5: 5',
        'String 4: 4',
        'String 3: 2',
        'String 2: 3',
        'String 2: 3',
        'String 3: 4',
        'String 4: 5',
        'String 5: 5',
      ]);

      // Part 4 BackingTrack: I–IV–V–I across G, C, and D
      const backingBtn = (label: string) =>
        [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
      expect(container.querySelector('#backing .bars')?.textContent).toContain('D');
      click(backingBtn('C'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('F');
      click(backingBtn('D'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('A');

      // Vietnamese labels
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe(
        'Đảo chiều khi đổi hợp âm (voice leading lên–xuống)',
      );
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Cuối bar 1 (1)');
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Đầu bar 2 (2)');
      expect(container.querySelector('#pattern')?.textContent).toContain('Lên → xuống');
      expect(container.querySelector('#pattern')?.textContent).toContain('Xuống → lên');
    } finally {
      vi.useRealTimers();
    }
  });

  it('navigates from session 28 appendix card to minor-triad-in-box-1, highlights 1–♭3–5 against dimmed 4/♭7, plays beat-aligned tab, and transposes i–iv vamp', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/chord-tones-in-the-box', player);
      const link = container.querySelector(
        '#play .session-appendix a[href="/theory/arpeggios/minor-triad-in-box-1?from=chord-tones-in-the-box"]',
      )!;
      expect(link).not.toBeNull();
      click(link);
      expect(window.location.pathname).toBe('/theory/arpeggios/minor-triad-in-box-1');
      expect(localStorage.getItem(SESSIONS_STORAGE_KEY)).toBeNull();
      expect(
        container.querySelector('a.back[href="/theory/s/chord-tones-in-the-box"]'),
      ).not.toBeNull();

      // Part 1 & Part 2: Am box 1 (frets 5–8) highlights 8 triad tones (1, ♭3, 5) and dims 4 passing notes (4, ♭7)
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('Am');
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('♭3');
      expect(
        [...container.querySelectorAll('#fretboard .dot:not(.dim) text')].map(
          (el) => el.textContent,
        ),
      ).toEqual(['1', '♭3', '5', '1', '♭3', '5', '1', '♭3']);
      expect(
        [...container.querySelectorAll('#fretboard .dot.dim text')].map((el) => el.textContent),
      ).toEqual(['4', '♭7', '4', '♭7']);
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Scale note');

      // Part 3: 2-bar Up phrase (chord tones on beats 1 & 3, passing notes on beats 2 & 4)
      const tabLabels = () =>
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        );
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(1);
      expect(tabLabels()).toEqual([
        'String 6: 8',
        'String 5: 5',
        'String 5: 7',
        'String 4: 5',
        'String 4: 7',
        'String 3: 7',
        'String 2: 5',
        'String 2: 8',
      ]);

      const patternBtn = (label: string) =>
        [...container.querySelectorAll('#pattern button')].find((b) => b.textContent === label)!;
      click(patternBtn('Down'));
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(1);
      expect(tabLabels()).toEqual([
        'String 1: 5',
        'String 2: 8',
        'String 2: 5',
        'String 3: 7',
        'String 3: 5',
        'String 4: 5',
        'String 5: 7',
        'String 5: 5',
      ]);
      click(patternBtn('Up–down'));
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(3);
      expect(tabLabels()).toHaveLength(16);
      click(patternBtn('Up'));

      const beforePlay = plucks.length;
      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      expect(plucks.length).toBeGreaterThan(beforePlay);
      click(patternBtn('Stop'));
      const afterStop = plucks.length;
      act(() => vi.advanceTimersByTime(1000));
      expect(plucks.length).toBe(afterStop);

      // Variant chips switch to open Em (frets 0–3) and Gm (frets 3–6, B♭ spelling)
      const variantBtn = (prefix: string) =>
        [...container.querySelectorAll('#fretboard button')].find((b) =>
          b.textContent?.startsWith(prefix),
        )!;
      click(variantBtn('Em ·'));
      expect(tabLabels().slice(0, 4)).toEqual([
        'String 6: 3',
        'String 5: 0',
        'String 5: 2',
        'String 4: 0',
      ]);
      click(variantBtn('Gm ·'));
      click(variantBtn('Notes'));
      expect(
        container.querySelector('#fretboard .dot[aria-label^="B♭,"]'),
      ).not.toBeNull();

      // Part 4 BackingTrack: i – iv minor vamp across Am, Em, and Gm
      const backingBtn = (label: string) =>
        [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Am');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Dm');
      click(backingBtn('Em'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Em');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Am');
      click(backingBtn('Gm'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Gm');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Cm');

      // Vietnamese title & legend
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe(
        'Minor triad bên trong minor pentatonic box 1',
      );
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Nốt của scale');
    } finally {
      vi.useRealTimers();
    }
  });

  it('navigates from session 30 appendix card to major-triad-in-pentatonic, lights I/V/vi/IV triads in the major pentatonic box, plays 4-bar tab, and transposes pop backing across G, C, D', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/phrasing-and-motifs', player);
      const link = container.querySelector(
        '#play .session-appendix a[href="/theory/arpeggios/major-triad-in-pentatonic?from=phrasing-and-motifs"]',
      )!;
      expect(link).not.toBeNull();
      click(link);
      expect(window.location.pathname).toBe('/theory/arpeggios/major-triad-in-pentatonic');
      expect(localStorage.getItem(SESSIONS_STORAGE_KEY)).toBeNull();
      expect(
        container.querySelector('a.back[href="/theory/s/phrasing-and-motifs"]'),
      ).not.toBeNull();

      // Part 1 & Part 2: G major pentatonic box (frets 2–5) lights 7 triad dots (1, 3, 5) and dims 5 passing dots (2, 6)
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('G');
      expect(
        [...container.querySelectorAll('#fretboard .dot:not(.dim) text')].map(
          (el) => el.textContent,
        ),
      ).toEqual(['1', '3', '5', '1', '3', '5', '1']);
      expect(
        [...container.querySelectorAll('#fretboard .dot.dim text')].map((el) => el.textContent),
      ).toEqual(['2', '6', '2', '6', '2']);
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Scale note');

      // Part 3: 4-bar I–V–vi–IV tab (3 bar lines, 16 quarter notes)
      const tabLabels = () =>
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        );
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(3);
      expect(tabLabels()).toEqual([
        'String 6: 3',
        'String 6: 5',
        'String 5: 2',
        'String 4: 2',
        'String 5: 5',
        'String 4: 2',
        'String 4: 4',
        'String 3: 2',
        'String 4: 5',
        'String 3: 2',
        'String 3: 4',
        'String 2: 5',
        'String 3: 5',
        'String 2: 5',
        'String 1: 3',
        'String 1: 5',
      ]);

      const patternBtn = (label: string) =>
        [...container.querySelectorAll('#pattern button')].find((b) => b.textContent === label)!;
      click(patternBtn('Down'));
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(3);
      expect(tabLabels()).toHaveLength(16);
      expect(tabLabels()[0]).toBe('String 1: 3');

      click(patternBtn('Up–down'));
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(3);
      expect(tabLabels()).toEqual([
        'String 6: 3',
        'String 6: 5',
        'String 5: 2',
        'String 4: 2',
        'String 4: 4',
        'String 4: 2',
        'String 5: 5',
        'String 6: 5',
        'String 5: 2',
        'String 4: 2',
        'String 4: 5',
        'String 3: 2',
        'String 4: 5',
        'String 4: 2',
        'String 5: 3',
        'String 6: 5',
      ]);
      click(patternBtn('Up'));

      const beforePlay = plucks.length;
      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      expect(plucks.length).toBeGreaterThan(beforePlay);
      click(patternBtn('Stop'));
      const afterStop = plucks.length;
      act(() => vi.advanceTimersByTime(1000));
      expect(plucks.length).toBe(afterStop);

      // Variant chips highlight each chord's triad inside the same pentatonic box
      const variantBtn = (prefix: string) =>
        [...container.querySelectorAll('#fretboard button')].find((b) =>
          b.textContent?.startsWith(prefix),
        )!;
      click(variantBtn('V ·'));
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('D');
      expect(tabLabels()).toEqual([
        'String 6: 2',
        'String 6: 5',
        'String 5: 5',
        'String 4: 2',
        'String 4: 4',
        'String 3: 2',
        'String 2: 3',
        'String 2: 5',
      ]);
      click(variantBtn('vi ·'));
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('♭3');
      click(variantBtn('IV ·'));
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('C');
      click(variantBtn('Notes'));
      expect(
        container.querySelector('#fretboard .dot[aria-label^="C,"]'),
      ).not.toBeNull();

      // Part 4 BackingTrack: pop I – V – vi – IV across G, C, and D
      const backingBtn = (label: string) =>
        [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Em');
      click(backingBtn('C'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Am');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('F');
      click(backingBtn('D'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Bm');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('A');

      // Vietnamese title & legend
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe(
        'Major triad trong major pentatonic trên vòng I – V – vi – IV',
      );
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Nốt của scale');
    } finally {
      vi.useRealTimers();
    }
  });

  it('navigates from session 29 appendix card to dom7-with-blues-scale, overlays I7/IV7/V7 onto minor blues box 1, plays shuffle tab, and transposes 12-bar backing across A, E, G', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/guide-tones', player);
      const link = container.querySelector(
        '#play .session-appendix a[href="/theory/arpeggios/dom7-with-blues-scale?from=guide-tones"]',
      )!;
      expect(link).not.toBeNull();
      click(link);
      expect(window.location.pathname).toBe('/theory/arpeggios/dom7-with-blues-scale');
      expect(localStorage.getItem(SESSIONS_STORAGE_KEY)).toBeNull();
      expect(container.querySelector('a.back[href="/theory/s/guide-tones"]')).not.toBeNull();
      expect(container.querySelector('a[href="/theory/s/phrasing-and-motifs"]')).not.toBeNull();

      // Part 1 & Part 2: A minor blues box 1 dimmed behind A7 (I7) tones including 3 and ♭7
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('A7');
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('♭7');
      expect(container.querySelectorAll('#fretboard .dot:not(.dim)')).toHaveLength(8);
      expect(container.querySelectorAll('#fretboard .dot.dim')).toHaveLength(7);
      expect(container.querySelectorAll('#fretboard .dot.homeMajor')).toHaveLength(2);
      expect(
        [...container.querySelectorAll('#fretboard .dot.dim text')].map((el) => el.textContent),
      ).toContain('♭5');
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('7th / ♭7');
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Scale note');

      // Part 3: 4-bar 8th-note tab with Shuffle/Straight feel and Start/Stop
      const tabLabels = () =>
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        );
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(3);
      expect(tabLabels()).toHaveLength(32);
      expect(tabLabels().slice(0, 8)).toEqual([
        'String 6: 5',
        'String 6: 8',
        'String 5: 6',
        'String 5: 7',
        'String 4: 5',
        'String 4: 7',
        'String 3: 5',
        'String 3: 6',
      ]);

      const patternBtn = (label: string) =>
        [...container.querySelectorAll('#pattern button')].find((b) => b.textContent === label)!;
      click(patternBtn('Down'));
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(3);
      expect(tabLabels()).toHaveLength(32);
      expect(tabLabels()[0]).toBe('String 3: 6');

      click(patternBtn('Up–down'));
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(3);
      expect(tabLabels()[8]).toBe('String 3: 5');
      expect(tabLabels()[16]).toBe('String 2: 5');

      click(patternBtn('4/4 straight'));
      click(patternBtn('Shuffle'));
      click(patternBtn('Up'));

      const beforePlay = plucks.length;
      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      expect(plucks.length).toBeGreaterThan(beforePlay);
      click(patternBtn('Stop'));
      const afterStop = plucks.length;
      act(() => vi.advanceTimersByTime(1000));
      expect(plucks.length).toBe(afterStop);

      // Variant chips switch between I7, IV7 (D7), and V7 (E7) inside the same box
      const variantBtn = (prefix: string) =>
        [...container.querySelectorAll('#fretboard button')].find((b) =>
          b.textContent?.startsWith(prefix),
        )!;
      click(variantBtn('IV7 ·'));
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('D7');
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(0);
      expect(tabLabels()).toHaveLength(8);
      expect(
        container.querySelector('#fretboard .dot:not(.dim)[aria-label*="fret 7, string 2"]'),
      ).not.toBeNull();

      click(variantBtn('V7 ·'));
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('E7');
      expect(tabLabels()).toHaveLength(8);
      click(variantBtn('Notes'));
      expect(
        container.querySelector('#fretboard .dot:not(.dim)[aria-label^="G♯, fret 6, string 4"]'),
      ).not.toBeNull();

      // Part 4 BackingTrack: 12-bar blues shuffle across A, E, and G
      const backingBtn = (label: string) =>
        [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
      expect(container.querySelector('#backing .bars')?.textContent).toContain('D7');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('E7');
      click(backingBtn('E'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('A7');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('B7');
      click(backingBtn('G'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('C7');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('D7');

      // Vietnamese title & legend
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe(
        'Kết hợp dominant 7 arpeggio và minor blues scale',
      );
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Bậc 7 / ♭7');
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Nốt của scale');

      // Suggested-in link navigates to Session 30 where the same appendix card is listed
      click(container.querySelector('a[href="/theory/s/phrasing-and-motifs"]')!);
      expect(
        container.querySelector(
          '#play .session-appendix a[href="/theory/arpeggios/dom7-with-blues-scale?from=phrasing-and-motifs"]',
        ),
      ).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('navigates from session 32 appendix card to solo-arpeggio-scale-capstone, lights I/vi/IV/V over G major scale, plays 8-bar voice-led tab, and transposes I–vi–IV–V backing across G, A, C', () => {
    vi.useFakeTimers({
      toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'performance'],
    });
    try {
      const { player, plucks } = fakePlayer();
      render('/theory/s/your-first-solo', player);
      const link = container.querySelector(
        '#play .session-appendix a[href="/theory/arpeggios/solo-arpeggio-scale-capstone?from=your-first-solo"]',
      )!;
      expect(link).not.toBeNull();
      click(link);
      expect(window.location.pathname).toBe('/theory/arpeggios/solo-arpeggio-scale-capstone');
      expect(localStorage.getItem(SESSIONS_STORAGE_KEY)).toBeNull();
      expect(container.querySelector('a.back[href="/theory/s/your-first-solo"]')).not.toBeNull();

      // Part 1 & Part 2: G major scale (17 notes in frets 2–5) with I (G) triad lit (7 chord dots, 10 dimmed scale dots)
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('G');
      expect(container.querySelectorAll('#fretboard .dot:not(.dim)')).toHaveLength(7);
      expect(container.querySelectorAll('#fretboard .dot.dim')).toHaveLength(10);
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Scale note');

      // Part 3: 8-bar I–vi–IV–V–I–vi–IV–V tab (7 bar lines, 32 quarter notes)
      const tabLabels = () =>
        [...container.querySelectorAll('#pattern .tabnum')].map((el) =>
          el.getAttribute('aria-label'),
        );
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(7);
      expect(tabLabels()).toHaveLength(32);
      expect(tabLabels().slice(0, 4)).toEqual([
        'String 6: 3',
        'String 6: 5',
        'String 5: 2',
        'String 5: 3',
      ]);

      const patternBtn = (label: string) =>
        [...container.querySelectorAll('#pattern button')].find((b) => b.textContent === label)!;
      click(patternBtn('Down'));
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(7);
      expect(tabLabels()).toHaveLength(32);
      expect(tabLabels()[0]).toBe('String 1: 3');

      click(patternBtn('Up–down'));
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(7);
      expect(tabLabels()).toHaveLength(32);
      expect(tabLabels()[0]).toBe('String 6: 3');
      expect(tabLabels()[16]).toBe('String 1: 3');

      click(patternBtn('Up'));
      const beforePlay = plucks.length;
      click(patternBtn('Start'));
      act(() => vi.advanceTimersByTime(500));
      expect(plucks.length).toBeGreaterThan(beforePlay);
      click(patternBtn('Stop'));
      const afterStop = plucks.length;
      act(() => vi.advanceTimersByTime(1000));
      expect(plucks.length).toBe(afterStop);

      // Variant chips switch I, vi (Em), IV (C), V (D) inside the same 4-fret position
      const variantBtn = (prefix: string) =>
        [...container.querySelectorAll('#fretboard button')].find((b) =>
          b.textContent?.startsWith(prefix),
        )!;
      click(variantBtn('vi ·'));
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('Em');
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('♭3');
      expect(container.querySelectorAll('#pattern .tabbar')).toHaveLength(1);
      expect(tabLabels()).toHaveLength(8);

      click(variantBtn('IV ·'));
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('C');
      click(variantBtn('V ·'));
      expect(container.querySelector('#how-it-works .formula')?.textContent).toContain('D');
      click(variantBtn('Notes'));
      expect(
        container.querySelector('#fretboard .dot:not(.dim)[aria-label^="F♯, fret 4, string 4"]'),
      ).not.toBeNull();

      // Part 4 BackingTrack: I – vi – IV – V across G, A, and C
      const backingBtn = (label: string) =>
        [...container.querySelectorAll('#backing button')].find((b) => b.textContent === label)!;
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Em');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('D');
      click(backingBtn('A'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('F♯m');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('E');
      click(backingBtn('C'));
      expect(container.querySelector('#backing .bars')?.textContent).toContain('Am');
      expect(container.querySelector('#backing .bars')?.textContent).toContain('F');

      // Vietnamese title & legend
      click(container.querySelector('button[lang="vi"]')!);
      expect(container.querySelector('h1')?.textContent).toBe(
        'Solo đổi hợp âm: arpeggio làm khung, scale làm cầu nối',
      );
      expect(container.querySelector('#fretboard .legend')?.textContent).toContain('Nốt của scale');
    } finally {
      vi.useRealTimers();
    }
  });
});
