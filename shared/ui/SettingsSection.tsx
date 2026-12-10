import { useId, type ReactNode } from 'react';

/** One titled block of the settings modal. */
export function SettingsSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <section className="settings-section" aria-labelledby={id}>
      <h3 id={id} className="settings-heading">
        {title}
      </h3>
      {children}
    </section>
  );
}

/** One setting: its name and a one-line explanation on the left, its control on the right. */
export function SettingsRow({
  title,
  description,
  control,
}: {
  title: ReactNode;
  description?: ReactNode;
  control: ReactNode;
}) {
  return (
    <div className="settings-row">
      <div className="settings-text">
        <div className="settings-title">{title}</div>
        {description !== undefined && <p className="settings-desc">{description}</p>}
      </div>
      <div className="settings-control">{control}</div>
    </div>
  );
}
