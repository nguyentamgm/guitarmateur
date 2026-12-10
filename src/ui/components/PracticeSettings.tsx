import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Button, Toggle } from '@shared/ui/controls';
import { SettingsRow, SettingsSection } from '@shared/ui/SettingsSection';
import { exportStateToJson, importStateFromJson, type Action, type AppState } from '../../state';
import { useT } from '../useT';

/**
 * Practice's own sections inside the settings modal: Neck (left-handed), Your setup
 * (export/import), and App (install, when offered by the browser).
 */
export function PracticeSettings({
  state,
  dispatch,
  install,
}: {
  state: AppState;
  dispatch: (action: Action) => void;
  /** From useInstall() in App; the App section shows only while `canInstall`. */
  install: { canInstall: boolean; install(): void };
}) {
  const t = useT(state.language);
  const [status, setStatus] = useState<{ text: string; tone: 'ok' | 'warn' } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  function showStatus(next: { text: string; tone: 'ok' | 'warn' }, ms: number) {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    setStatus(next);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setStatus(null);
    }, ms);
  }

  function handleExport() {
    const json = exportStateToJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'guitarmateur-practice.json';
    // Firefox ignores downloads on anchors that are not in the document, and revoking the
    // object URL synchronously after click() can abort the download before it starts.
    // Append, click, detach, then revoke on the next macrotask.
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result;
      if (typeof text !== 'string') {
        showStatus({ text: t('common.importInvalid'), tone: 'warn' }, 2500);
        return;
      }
      const imported = importStateFromJson(text, state.language);
      if (!imported) {
        showStatus({ text: t('common.importInvalid'), tone: 'warn' }, 2500);
      } else {
        dispatch({ type: 'SET_STATE', payload: imported });
        showStatus({ text: t('settings.importLoaded'), tone: 'ok' }, 2000);
      }
    };
    reader.readAsText(file);
    // Reset so re-selecting the same file triggers onChange again
    e.target.value = '';
  }

  return (
    <>
      <SettingsSection title={t('settings.neck')}>
        <SettingsRow
          title={t('common.leftHanded')}
          description={t('settings.leftHandedHint')}
          control={
            <Toggle
              checked={state.leftHanded}
              ariaLabel={t('common.leftHanded')}
              onChange={(value) => dispatch({ type: 'setLeftHanded', value })}
            />
          }
        />
      </SettingsSection>

      <SettingsSection title={t('settings.setup')}>
        <SettingsRow
          title={t('settings.exportTitle')}
          description={t('settings.exportHint')}
          control={
            <Button ghost onClick={handleExport}>
              {t('common.export')}
            </Button>
          }
        />
        <SettingsRow
          title={t('settings.importTitle')}
          description={t('settings.importHint')}
          control={
            <Button ghost onClick={handleImportClick}>
              {t('common.import')}
            </Button>
          }
        />
        <p role="status" aria-live="polite" className="settings-status" data-tone={status?.tone}>
          {status?.text ?? ''}
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          hidden
          onChange={handleFileChange}
        />
      </SettingsSection>

      {install.canInstall && (
        <SettingsSection title={t('settings.app')}>
          <SettingsRow
            title={t('install.title')}
            description={t('install.hint')}
            control={<Button onClick={install.install}>{t('install.button')}</Button>}
          />
        </SettingsSection>
      )}
    </>
  );
}
