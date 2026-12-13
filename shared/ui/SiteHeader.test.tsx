import { act, createElement, type MouseEvent } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SiteHeader } from './SiteHeader';
import type { SiteSection } from './siteSections';
import { THEME_STORAGE_KEY } from './useTheme';

const LABELS = { practice: 'Practice', ear: 'Ear training', lessons: 'Theory', arpeggios: 'Arpeggios', legato: 'Legato' };
const LANGUAGES = [
  { id: 'en', tag: 'en', name: 'English' },
  { id: 'vi', tag: 'vi', name: 'Tiếng Việt' },
] as const;
const THEME_LABELS = { system: 'System', light: 'Light', dark: 'Dark' } as const;

const mounted: { root: Root; container: HTMLElement }[] = [];

afterEach(() => {
  for (const { root, container } of mounted.splice(0)) {
    act(() => root.unmount());
    container.remove();
  }
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

function render(
  props: {
    current?: SiteSection;
    language?: 'en' | 'vi';
    onNavigate?: (e: MouseEvent<HTMLAnchorElement>, href: string) => void;
  } = {},
) {
  const container = document.createElement('div');
  document.body.append(container);
  const root = createRoot(container);
  mounted.push({ root, container });
  const onLanguage = vi.fn();
  act(() =>
    root.render(
      createElement(SiteHeader<'en' | 'vi'>, {
        brand: 'Guitarmateur',
        navLabel: 'Sections',
        labels: LABELS,
        languageLabel: 'Language',
        languages: LANGUAGES,
        language: props.language ?? 'en',
        onLanguage,
        themeLabel: 'Appearance',
        themeLabels: THEME_LABELS,
        settingsLabel: 'Settings',
        closeLabel: 'Close',
        current: props.current,
        onNavigate: props.onNavigate,
      }),
    ),
  );
  return { container, onLanguage };
}

describe('SiteHeader', () => {
  it('shows brand, then the sections in site order, then the settings button', () => {
    const { container } = render({ current: 'practice' });
    const header = container.querySelector('header.topbar')!;
    expect(header.querySelector('a.brand')!.getAttribute('href')).toBe('/');
    const tools = [...header.querySelector('.topbar-tools')!.children].map((el) => el.tagName);
    expect(tools).toEqual(['NAV', 'BUTTON']);
    const items = [...header.querySelector('nav')!.children].map((el) =>
      el.classList.contains('navsep') ? '|' : [el.textContent, el.getAttribute('href')],
    );
    expect(items).toEqual([
      ['Practice', '/'],
      ['Ear training', '/ear-training'],
      '|',
      ['Theory', '/theory'],
      ['Arpeggios', '/theory/arpeggios'],
      ['Legato', '/theory/legato'],
    ]);
  });

  it.each([
    ['practice', '/'],
    ['ear', '/ear-training'],
    ['lessons', '/theory'],
    ['arpeggios', '/theory/arpeggios'],
    ['legato', '/theory/legato'],
  ] as const)('marks %s as the current page', (current, href) => {
    const { container } = render({ current });
    const marked = container.querySelectorAll('[aria-current="page"]');
    expect(marked).toHaveLength(1);
    expect(marked[0]!.getAttribute('href')).toBe(href);
  });

  it('opens settings, switches language and theme there, and closes on Escape', () => {
    const { container, onLanguage } = render({ language: 'vi' });
    expect(container.querySelector('button[lang]')).toBeNull();
    const gear = container.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')!;
    act(() => gear.click());
    const dialog = document.body.querySelector<HTMLElement>('[role="dialog"]')!;
    expect(dialog).not.toBeNull();

    const en = dialog.querySelector<HTMLButtonElement>('button[lang="en"]')!;
    act(() => en.click());
    expect(onLanguage).toHaveBeenCalledWith('en');

    const pickTheme = (name: string) =>
      [...dialog.querySelectorAll<HTMLButtonElement>('.settings-theme')].find(
        (b) => b.textContent === name,
      )!;
    act(() => pickTheme('Dark').click());
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    act(() => pickTheme('Light').click());
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');

    act(() => pickTheme('System').click());
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('system');

    act(() => {
      dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    });
    expect(document.body.querySelector('[role="dialog"]')).toBeNull();
  });

  it('hands each section click to onNavigate with its href', () => {
    const onNavigate = vi.fn((e: MouseEvent<HTMLAnchorElement>) => e.preventDefault());
    const { container } = render({ onNavigate });
    act(() => container.querySelector<HTMLAnchorElement>('a[href="/theory"]')!.click());
    expect(onNavigate).toHaveBeenCalledWith(expect.anything(), '/theory');
  });
});
