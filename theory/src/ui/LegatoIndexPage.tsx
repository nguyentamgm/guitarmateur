import { LEGATO, LEGATO_GROUPS, legatoOf } from '../legato';
import { fill } from '../i18n';
import { useTheory } from './context';
import { Link } from './Link';
import { legatoProgress } from './legatoView';
import { hrefFor } from './router';

export function LegatoIndexPage() {
  const { ui, lang } = useTheory();

  return (
    <main className="wrap">
      <section className="hero">
        <Link href={hrefFor({ page: 'path' })} className="back">
          {ui.backToPath}
        </Link>
        <h1>{ui.legato.title}</h1>
        <p className="lead">{ui.legato.lead}</p>
      </section>

      {LEGATO_GROUPS.map((group) => {
        const items = legatoOf(group);
        const groupCopy = ui.legato.groups[group];
        return (
          <section key={group} id={group} className="contents">
            <h2>{groupCopy.title}</h2>
            <p className="prose muted">{groupCopy.description}</p>
            {items.length > 0 ? (
              <ol className="lesson-list">
                {items.map((item) => {
                  const copy = item.copy[lang];
                  const num = LEGATO.indexOf(item) + 1;
                  const progress = legatoProgress(item);
                  return (
                    <li key={item.slug}>
                      <Link href={hrefFor({ page: 'legatoExercise', slug: item.slug })} className="lesson-card">
                        <b className="num">{String(num).padStart(2, '0')}</b>
                        <span className="lesson-title">{copy.title}</span>
                        <span className="lesson-summary">{copy.summary}</span>
                        {progress && <span className="lesson-status started">{fill(ui.legato.progress, progress)}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            ) : (
              <p className="prose muted">{ui.pathComingSoon}</p>
            )}
          </section>
        );
      })}
    </main>
  );
}
