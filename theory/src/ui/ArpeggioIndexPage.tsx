import { ARPEGGIOS, ARPEGGIO_GROUPS, arpeggiosOf } from '../arpeggios';
import { useTheory } from './context';
import { Link } from './Link';
import { hrefFor } from './router';

export function ArpeggioIndexPage() {
  const { ui, lang } = useTheory();

  return (
    <main className="wrap">
      <section className="hero">
        <Link href={hrefFor({ page: 'path' })} className="back">
          {ui.backToPath}
        </Link>
        <h1>{ui.arpeggios.title}</h1>
        <p className="lead">{ui.arpeggios.lead}</p>
      </section>

      {ARPEGGIO_GROUPS.map((group) => {
        const items = arpeggiosOf(group);
        const groupCopy = ui.arpeggios.groups[group];
        return (
          <section key={group} id={group} className="contents">
            <h2>{groupCopy.title}</h2>
            <p className="prose muted">{groupCopy.description}</p>
            {items.length > 0 ? (
              <ol className="lesson-list">
                {items.map((item) => {
                  const copy = item.copy[lang];
                  const num = ARPEGGIOS.indexOf(item) + 1;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={hrefFor({ page: 'arpeggio', slug: item.slug })}
                        className="lesson-card"
                      >
                        <b className="num">{String(num).padStart(2, '0')}</b>
                        <span className="lesson-title">{copy.title}</span>
                        <span className="lesson-summary">{copy.summary}</span>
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
