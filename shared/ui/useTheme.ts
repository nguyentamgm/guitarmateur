import { useCallback, useEffect, useState } from 'react';
import { browserStorage, type KeyValue } from '../platform/storage';

/** The theme preference shared across Practice, Theory, and Ear training. */
export type ThemeMode = 'system' | 'light' | 'dark';

export const THEME_STORAGE_KEY = 'gm.theme';
export const THEME_MODES: readonly ThemeMode[] = ['system', 'light', 'dark'];

export function isThemeMode(v: unknown): v is ThemeMode {
  return v === 'system' || v === 'light' || v === 'dark';
}

export function loadStoredTheme(storage: KeyValue | null = browserStorage()): ThemeMode {
  if (!storage) return 'system';
  try {
    const raw = storage.getItem(THEME_STORAGE_KEY);
    return isThemeMode(raw) ? raw : 'system';
  } catch {
    return 'system';
  }
}

export function saveStoredTheme(mode: ThemeMode, storage: KeyValue | null = browserStorage()): void {
  if (!storage) return;
  try {
    storage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Blocked storage: the choice lasts for this visit only.
  }
}

export function applyTheme(mode: ThemeMode): void {
  const root = document.documentElement;
  if (mode === 'light' || mode === 'dark') {
    root.dataset.theme = mode;
  } else {
    root.removeAttribute('data-theme');
  }
}

/** Shared theme state synced to `<html data-theme>`, `gm.theme`, and other open tabs. */
export function useTheme(): readonly [ThemeMode, (mode: ThemeMode) => void] {
  const [theme, setThemeState] = useState<ThemeMode>(() => loadStoredTheme());

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === THEME_STORAGE_KEY) {
        setThemeState(loadStoredTheme());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    saveStoredTheme(mode);
  }, []);

  return [theme, setTheme] as const;
}
