import { useCallback, useEffect, useRef, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

/**
 * Catches the browser's one-time `beforeinstallprompt` event on page load so the settings modal
 * can offer "Install" whenever it is opened.
 */
export function useInstall(): { canInstall: boolean; install(): void } {
  const [prompt, setPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const asking = useRef(false);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      asking.current = false;
      setPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      asking.current = false;
      setPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = useCallback(() => {
    // The browser's dialog can be shown once per event: a double-click must not ask twice.
    if (!prompt || asking.current) return;
    asking.current = true;
    void (async () => {
      try {
        await prompt.prompt();
        await prompt.userChoice;
      } finally {
        asking.current = false;
        setPrompt(null);
      }
    })();
  }, [prompt]);

  return { canInstall: prompt !== null, install };
}
