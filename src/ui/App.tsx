import { useEffect, useState } from 'react';
import { useAppState } from '../state';
import { LOCALES } from '../i18n';
import { theme } from './theme';
import { ScalePositionSection } from './components/ScalePositionSection';
import { ProgressionSection } from './components/ProgressionSection';
import { PracticeSection } from './components/PracticeSection';
import { PracticeSettings } from './components/PracticeSettings';
import { SiteHeader } from './components/SiteHeader';
import type { LabelMode } from '@shared/ui/Fretboard';
import { ErrorBoundary } from './ErrorBoundary';
import { useInstall } from './useInstall';
import { useT } from './useT';

/**
 * App shell: header + the three practice steps. State is provided by `useAppState` and threaded
 * down to sections — each section is presentational apart from reading its slice of state.
 */
export function App() {
  const [state, dispatch] = useAppState();
  const t = useT(state.language);
  const install = useInstall();
  // Degrees or note names on every neck; for this visit.
  const [labels, setLabels] = useState<LabelMode>('degree');
  // The bar being heard in Step 3's playback, lit on Step 2's bar grid.
  const [bar, setBar] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = LOCALES[state.language].tag;
    // The page is named by its header link: "Practice · Guitarmateur", as Theory titles its pages.
    document.title = `${t('nav.practice')} · ${t('nav.brand')}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('app.description'));
  }, [state.language, t]);

  return (
    <>
      <SiteHeader
        language={state.language}
        onLanguage={(language) => dispatch({ type: 'setLanguage', language })}
        settings={<PracticeSettings state={state} dispatch={dispatch} install={install} />}
      />
      {/* Same 1000px column as the site header (and Theory's pages). */}
      <main style={{ display: 'block', maxWidth: 1032, margin: '0 auto', padding: '32px 16px 72px' }}>
        <div className="practice-hero">
          <div className="eyebrow">{t('app.kicker')}</div>
          <h1 style={{ fontSize: 'clamp(1.9rem, 4.4vw, 2.75rem)', margin: '8px 0 10px' }}>
            {t('nav.practice')}
          </h1>
          <p style={{ margin: 0, color: theme.muted, fontSize: 16, maxWidth: 640, lineHeight: 1.55 }}>
            {t('app.subtitle')}
          </p>
          <p style={{ margin: '8px 0 0', color: theme.subtle, fontSize: 14 }}>
            {t('app.playAlongNote')}
          </p>
        </div>

        <ErrorBoundary t={t}>
          <ScalePositionSection state={state} dispatch={dispatch} labels={labels} onLabels={setLabels} />
          <ProgressionSection state={state} dispatch={dispatch} currentBar={bar} />
          <PracticeSection state={state} dispatch={dispatch} onBar={setBar} labels={labels} />
        </ErrorBoundary>
      </main>
    </>
  );
}
