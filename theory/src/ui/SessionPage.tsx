import { Fragment } from 'react';
import { ARPEGGIOS, findArpeggio } from '../arpeggios';
import { LEGATO, findLegato } from '../legato';
import { fill } from '../i18n';
import { findConceptEntry } from '../lessons';
import {
  PARTS,
  SESSIONS,
  SESSION_CONCEPT_LINKS,
  sessionNeighbours,
  type Session,
} from '../sessions';
import { useTheory } from './context';
import { Link } from './Link';
import { hrefFor, type Route } from './router';
import { SessionBlock } from './sessions/SessionBlock';
import { SessionCheck } from './sessions/SessionCheck';
import { SessionDone } from './sessions/SessionDone';
import { SessionSettingsBar, SessionSettingsProvider } from './sessions/SessionSettings';

export function SessionPage({ session }: { session: Session }) {
  const { ui, lang } = useTheory();
  const copy = session.copy[lang];
  const { prev, next } = sessionNeighbours(session.slug);
  const conceptLinks = SESSION_CONCEPT_LINKS[session.slug] ?? [];
  const appendixItems = (session.appendix ?? [])
    .map((slug) => findArpeggio(slug))
    .filter((a): a is NonNullable<typeof a> => a !== undefined);
  const legatoItems = (session.legato ?? [])
    .map((slug) => findLegato(slug))
    .filter((e): e is NonNullable<typeof e> => e !== undefined);
  const sessionNumber = (slug: string) => SESSIONS.findIndex((s) => s.slug === slug) + 1;

  return (
    <SessionSettingsProvider>
      <main className="wrap">
        <SessionSettingsBar settings={session.settings} />
        <section className="hero">
          <Link href={hrefFor({ page: 'path' })} className="back">
            {ui.session.backToPath}
          </Link>
          <h1>{copy.title}</h1>
          <div className="prose">
            <span className="eyebrow">{ui.session.goalLabel}</span>
            <p className="lead">{copy.goal}</p>
          </div>
          {conceptLinks.length > 0 && (
            <div className="prose muted">
              <span className="eyebrow">{ui.session.conceptsLabel}</span>
              <ul>
                {conceptLinks.map((ref) => {
                  const entry = findConceptEntry(ref.id);
                  if (!entry) return null;
                  const role = ref.role;
                  return (
                    <li key={ref.id}>
                      <Link href={`${hrefFor({ page: 'concepts' })}#${ref.id}`}>
                        {entry.copy[lang].name}
                      </Link>
                      {role.kind === 'taughtHere' && (
                        <>
                          {' — '}
                          <span>{ui.session.conceptTaughtHere}</span>
                          {role.practiceIn && (
                            <>
                              {' · '}
                              <Link href={hrefFor({ page: 'session', slug: role.practiceIn })}>
                                {fill(ui.session.conceptPracticeIn, {
                                  n: sessionNumber(role.practiceIn),
                                })}
                              </Link>
                            </>
                          )}
                        </>
                      )}
                      {role.kind === 'review' && (
                        <>
                          {' — '}
                          <Link href={hrefFor({ page: 'session', slug: role.session })}>
                            {fill(ui.session.conceptReviewIn, { n: sessionNumber(role.session) })}
                          </Link>
                        </>
                      )}
                      {role.kind === 'deepen' && (
                        <>
                          {' — '}
                          <Link href={hrefFor({ page: 'session', slug: role.session })}>
                            {fill(ui.session.conceptLearnIn, { n: sessionNumber(role.session) })}
                          </Link>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <div className="prose muted">
            <span className="eyebrow">{ui.session.needsLabel}</span>
            <p>{copy.needs}</p>
          </div>
          {copy.recap.length > 0 && (
            <div className="prose muted session-recap">
              <span className="eyebrow">{ui.session.recapLabel}</span>
              <ul>
                {copy.recap.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              {prev && (
                <Link
                  href={hrefFor({ page: 'session', slug: prev.slug })}
                  className="back"
                >
                  {ui.session.backToPrev}
                </Link>
              )}
            </div>
          )}
        </section>

        {PARTS.map((part, i) => {
          const partCopy = copy.parts[part];
          const blocks = session.parts[part];
          return (
            <section key={part} id={part} className="step">
              <div className="step-head prose">
                <span className="num">{fill(ui.session.partLabel, { n: i + 1 })}</span>
                <h2>{partCopy.title}</h2>
              </div>
              <div className="text prose">
                {partCopy.body.map((p, k) => (
                  <p key={k}>{p}</p>
                ))}
              </div>
              {blocks.map((block) => {
                const blockCopy = copy.blocks[block.key];
                return (
                  <Fragment key={block.key}>
                    {blockCopy?.intro && <p className="prose">{blockCopy.intro}</p>}
                    <SessionBlock session={session} block={block} />
                  </Fragment>
                );
              })}
              {part === 'play' && appendixItems.length > 0 && (
                <PracticeCard
                  title={ui.arpeggios.sessionCardTitle}
                  note={ui.arpeggios.sessionCardNote}
                  from={session.slug}
                  items={appendixItems.map((item) => ({
                    slug: item.slug,
                    num: ARPEGGIOS.indexOf(item) + 1,
                    route: { page: 'arpeggio', slug: item.slug },
                    copy: item.copy[lang],
                  }))}
                />
              )}
              {part === 'play' && legatoItems.length > 0 && (
                <PracticeCard
                  title={ui.legato.sessionCardTitle}
                  note={ui.legato.sessionCardNote}
                  from={session.slug}
                  items={legatoItems.map((item) => ({
                    slug: item.slug,
                    num: LEGATO.indexOf(item) + 1,
                    route: { page: 'legatoExercise', slug: item.slug },
                    copy: item.copy[lang],
                  }))}
                />
              )}
            </section>
          );
        })}

        {session.earLevel !== undefined && (
          <p className="prose session-ear-link">
            <a
              className="trainer"
              href={`/ear-training?level=${session.earLevel}&lang=${lang}`}
            >
              {fill(ui.session.earLink, { n: session.earLevel })}
            </a>
          </p>
        )}

        <SessionCheck session={session} />
        <SessionDone session={session} />

        <nav className="lesson-nav" aria-label={ui.lessonNavLabel}>
          <div className="lesson-nav-links">
            {prev && (
              <Link
                href={hrefFor({ page: 'session', slug: prev.slug })}
                className="lesson-nav-card prev"
              >
                <span className="eyebrow">{ui.session.prev}</span>
                <span className="lesson-title">{prev.copy[lang].title}</span>
              </Link>
            )}
            <Link
              href={hrefFor(next ? { page: 'session', slug: next.slug } : { page: 'path' })}
              className="lesson-nav-card next"
            >
              <span className="eyebrow">
                {next ? ui.session.nextSession : ui.session.backToPath}
              </span>
              <span className="lesson-title">{next ? next.copy[lang].title : ui.pathTitle}</span>
            </Link>
          </div>
        </nav>
        <footer className="foot">{ui.lessonFooter}</footer>
      </main>
    </SessionSettingsProvider>
  );
}

/** An optional practice list at the end of a session's Play part: arpeggios or legato exercises. */
function PracticeCard({
  title,
  note,
  from,
  items,
}: {
  title: string;
  note: string;
  from: string;
  items: readonly { slug: string; num: number; route: Route; copy: { title: string; summary: string } }[];
}) {
  return (
    <aside className="board session-appendix">
      <span className="eyebrow">{title}</span>
      <p className="prose muted">{note}</p>
      <ol className="lesson-list">
        {items.map((item) => (
          <li key={item.slug}>
            <Link href={`${hrefFor(item.route)}?from=${from}`} className="lesson-card">
              <b className="num">{String(item.num).padStart(2, '0')}</b>
              <span className="lesson-title">{item.copy.title}</span>
              <span className="lesson-summary">{item.copy.summary}</span>
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}
