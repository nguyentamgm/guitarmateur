import { CONCEPT_GROUPS, conceptsInGroup } from '../lessons';
import { useTheory } from './context';
import { Link } from './Link';
import { hrefFor } from './router';

export function ConceptsPage() {
  const { ui, lang } = useTheory();

  return (
    <main className="wrap">
      <section className="hero">
        <Link href={hrefFor({ page: 'path' })} className="back">
          {ui.backToPath}
        </Link>
        <h1>{ui.conceptsTitle}</h1>
        <p className="lead">{ui.conceptsLead}</p>
        <div className="controls">
          {CONCEPT_GROUPS.map((group) => (
            <Link key={group} href={`${hrefFor({ page: 'concepts' })}#${group}`} className="chip">
              {ui.conceptsGroups[group]}
            </Link>
          ))}
        </div>
      </section>

      {CONCEPT_GROUPS.map((group) => (
        <section key={group} id={group} className="contents">
          <h2>{ui.conceptsGroups[group]}</h2>
          <div className="lesson-list">
            {conceptsInGroup(group).map((entry) => {
              const copy = entry.copy[lang];
              return (
                <article key={entry.id} id={entry.id} className="step">
                  <div className="step-head">
                    {entry.concepts && entry.concepts.length > 0 && (
                      <span className="step-num">{entry.concepts.join(' · ')}</span>
                    )}
                    <h3>{copy.name}</h3>
                  </div>
                  <p className="prose">{copy.definition}</p>
                  <p className="prose muted">
                    <strong>{ui.conceptsExampleLabel}:</strong> {copy.example}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
