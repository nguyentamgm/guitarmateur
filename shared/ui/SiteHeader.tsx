import { Fragment, useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { RadioGroup } from './controls';
import { GearIcon } from './GearIcon';
import { Modal } from './Modal';
import { SettingsSection } from './SettingsSection';
import { SITE_SECTIONS, type SiteSection } from './siteSections';
import { THEME_MODES, useTheme, type ThemeMode } from './useTheme';

/** One choice of the language switch: its id, its BCP 47 tag, its name in that language. */
export interface SiteLanguage<L extends string> {
  readonly id: L;
  readonly tag: string;
  readonly name: string;
}

function ThemeIcon({ mode }: { mode: ThemeMode }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {mode === 'system' ? (
        <>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
        </>
      ) : mode === 'light' ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </>
      ) : (
        <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
      )}
    </svg>
  );
}

/**
 * The site header, the same on every page: brand · sections · settings (gear: language, theme, and
 * the page's settings). The text comes from the page (no copy lives in shared/). Links are plain
 * `<a href>`s; a page that navigates its own sections client-side (Theory) handles the click in
 * `onNavigate`.
 */
export function SiteHeader<L extends string>({
  brand,
  navLabel,
  labels,
  current,
  languageLabel,
  languages,
  language,
  onLanguage,
  themeLabel,
  themeLabels,
  settingsLabel,
  closeLabel,
  settings,
  onNavigate,
}: {
  brand: string;
  navLabel: string;
  labels: Readonly<Record<SiteSection, string>>;
  /** The section this page belongs to (`aria-current="page"`); none for a page outside them. */
  current?: SiteSection;
  languageLabel: string;
  languages: readonly SiteLanguage<L>[];
  language: L;
  onLanguage(language: L): void;
  /** The theme section title, e.g. "Appearance". */
  themeLabel: string;
  /** Labels for the three theme options: system, light, dark. */
  themeLabels: Readonly<Record<ThemeMode, string>>;
  /** The gear's accessible name and the modal title, e.g. "Settings". */
  settingsLabel: string;
  /** The modal's close button name, e.g. "Close". */
  closeLabel: string;
  /** The page's own settings sections, shown after Language and Appearance. Optional. */
  settings?: ReactNode;
  onNavigate?(e: MouseEvent<HTMLAnchorElement>, href: string): void;
}) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useTheme();

  // Randomize the ambient backdrop's starting phase once per visit so the shape is unique each load.
  useEffect(() => {
    const root = document.documentElement.style;
    if (root.getPropertyValue('--bg-d1')) return;
    const rand = (max: number) => `-${(Math.random() * max).toFixed(2)}s`;
    root.setProperty('--bg-d1', rand(23));
    root.setProperty('--bg-d2', rand(31));
    root.setProperty('--bg-d3', rand(41));
    root.setProperty('--bg-d4', rand(37));
  }, []);

  return (
    <>
      <header className="topbar">
        {/* The homepage is the practice app. */}
        <a href="/" className="brand">
          {brand}
        </a>
        <div className="topbar-tools">
          <nav className="topnav" aria-label={navLabel}>
            {SITE_SECTIONS.filter(({ hidden }) => !hidden).map(({ id, href, group }, i, shown) => (
              <Fragment key={id}>
                {i > 0 && shown[i - 1]!.group !== group && (
                  <span className="navsep" aria-hidden="true" />
                )}
                <a
                  href={href}
                  className="navlink"
                  aria-current={id === current ? 'page' : undefined}
                  onClick={onNavigate && ((e) => onNavigate(e, href))}
                >
                  {labels[id]}
                </a>
              </Fragment>
            ))}
          </nav>
          <button
            type="button"
            className="iconbtn settings-btn"
            aria-label={settingsLabel}
            title={settingsLabel}
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <GearIcon />
          </button>
        </div>
      </header>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={settingsLabel}
        closeLabel={closeLabel}
      >
        <SettingsSection title={languageLabel}>
          <RadioGroup className="settings-langs" label={languageLabel}>
            {languages.map((l) => (
              <button
                key={l.id}
                type="button"
                className="settings-lang"
                lang={l.tag}
                role="radio"
                aria-checked={l.id === language}
                tabIndex={l.id === language ? 0 : -1}
                onClick={() => onLanguage(l.id)}
              >
                <span className="settings-lang-name">{l.name}</span>
                <span className="settings-lang-code" aria-hidden="true">
                  {l.id.toUpperCase()}
                </span>
              </button>
            ))}
          </RadioGroup>
        </SettingsSection>
        <SettingsSection title={themeLabel}>
          <RadioGroup className="settings-themes" label={themeLabel}>
            {THEME_MODES.map((m) => (
              <button
                key={m}
                type="button"
                className="settings-theme"
                role="radio"
                aria-checked={m === theme}
                tabIndex={m === theme ? 0 : -1}
                onClick={() => setTheme(m)}
              >
                <ThemeIcon mode={m} />
                <span>{themeLabels[m]}</span>
              </button>
            ))}
          </RadioGroup>
        </SettingsSection>
        {settings}
      </Modal>
    </>
  );
}
