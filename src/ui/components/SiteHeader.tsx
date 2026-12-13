import type { ReactNode } from 'react';
import { LOCALES, type LocaleId } from '../../i18n';
import { SiteHeader as SharedSiteHeader } from '@shared/ui/SiteHeader';
import { useT } from '../useT';

const LANGUAGES = Object.values(LOCALES).map((l) => ({ id: l.id, tag: l.tag, name: l.endonym }));

/**
 * The site header (shared/ui/SiteHeader.tsx) with Practice's text. This page is Practice, so
 * Practice is the current section.
 */
export function SiteHeader({
  language,
  onLanguage,
  settings,
}: {
  language: LocaleId;
  onLanguage: (language: LocaleId) => void;
  settings?: ReactNode;
}) {
  const t = useT(language);
  return (
    <div className="site-top">
      <SharedSiteHeader
        brand={t('nav.brand')}
        navLabel={t('nav.label')}
        labels={{
          lessons: t('nav.lessons'),
          arpeggios: t('nav.arpeggios'),
          legato: t('nav.legato'),
          practice: t('nav.practice'),
          ear: t('nav.ear'),
        }}
        current="practice"
        languageLabel={t('common.language')}
        languages={LANGUAGES}
        language={language}
        onLanguage={onLanguage}
        themeLabel={t('settings.theme')}
        themeLabels={{
          system: t('settings.themeSystem'),
          light: t('settings.themeLight'),
          dark: t('settings.themeDark'),
        }}
        settingsLabel={t('settings.title')}
        closeLabel={t('settings.close')}
        settings={settings}
      />
    </div>
  );
}
