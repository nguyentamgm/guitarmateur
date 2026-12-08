import { ProgressMeter } from '@shared/ui/controls';
import { fill } from '../i18n';
import { PATH_STAGES, SESSIONS, sessionsOf } from '../sessions';
import { useSessionTicks, useTheory } from './context';
import { Link } from './Link';
import { hrefFor } from './router';
import { isDone, nextSession } from './sessionProgress';

export function PathPage({ missingPath }: { missingPath?: string }) {
  const { ui, lang } = useTheory();
  const ticks = useSessionTicks();
  const next = nextSession(ticks, SESSIONS);
  const doneCount = SESSIONS.filter((s) => isDone(ticks, s.slug, s.copy.en.canDo.length)).length;
  const totalCount = SESSIONS.length;
  const anyDone = doneCount > 0;

  return (
    <main className="wrap">
      <section className="hero">
        <span className="eyebrow">{ui.pathEyebrow}</span>
        <h1>{ui.pathTitle}</h1>
        <p className="lead">{ui.pathLead}</p>
        <div className="hero-actions">
          {next ? (
            <Link href={hrefFor({ page: 'session', slug: next.slug })} className="btn">
              {anyDone ? fill(ui.pathContinue, { title: next.copy[lang].title }) : ui.pathStart}
            </Link>
          ) : (
            <>
              <p className="prose">{ui.pathAllDone}</p>
              <a href={`/?lang=${lang}`} className="btn">
                {ui.navPractice}
              </a>
            </>
          )}
          <Link href={hrefFor({ page: 'review' })} className="toc-review">
            {ui.tocReview}
          </Link>
        </div>
        <div className="board path-progress">
          <ProgressMeter
            label={fill(ui.pathProgress, { done: doneCount, total: totalCount })}
            value={doneCount}
            max={totalCount}
          />
          <div className="path-quick-links">
            <a href="#path-accompany" className="path-pill">
              {ui.pathOneTitle}
            </a>
            <a href="#path-lead" className="path-pill">
              {ui.pathLeadTitle}
            </a>
            <Link href={hrefFor({ page: 'library' })} className="path-pill">
              {ui.pathLibraryLink}
            </Link>
            <Link href={hrefFor({ page: 'concepts' })} className="path-pill">
              {ui.pathConceptsLink}
            </Link>
          </div>
        </div>
        {missingPath !== undefined && (
          <p className="notice" role="status">
            {fill(ui.notFound, { path: missingPath })}
          </p>
        )}
      </section>

      {(['accompany', 'lead'] as const).map((path) => {
        const pathSessions = PATH_STAGES[path].flatMap((stage) => sessionsOf(path, stage));
        const pathDone = pathSessions.filter((s) =>
          isDone(ticks, s.slug, s.copy.en.canDo.length),
        ).length;
        return (
          <section key={path} id={`path-${path}`} className="contents path-section">
            <div className="path-head">
              <h2>{path === 'lead' ? ui.pathLeadTitle : ui.pathOneTitle}</h2>
              <span className="stage-count">
                {pathDone}/{pathSessions.length}
              </span>
            </div>
            {path === 'lead' && <p className="prose muted">{ui.pathLeadBody}</p>}
            {PATH_STAGES[path].map((stage) => {
              const sessions = sessionsOf(path, stage);
              const stageDone = sessions.filter((s) =>
                isDone(ticks, s.slug, s.copy.en.canDo.length),
              ).length;
              return (
                <section key={stage} className="stage-section">
                  <div className="stage-head">
                    <span className="stage-badge" aria-hidden="true">
                      {stage}
                    </span>
                    <h3>{ui.pathStage[stage]}</h3>
                    <span className="stage-count">
                      {stageDone}/{sessions.length}
                    </span>
                  </div>
                  {sessions.length > 0 ? (
                    <ol className="lesson-list">
                      {sessions.map((session) => {
                        const copy = session.copy[lang];
                        const num = SESSIONS.indexOf(session) + 1;
                        const done = isDone(ticks, session.slug, session.copy.en.canDo.length);
                        const isNext = next?.slug === session.slug;
                        const cardClass = [
                          'lesson-card',
                          done ? 'done' : '',
                          isNext ? 'up-next' : '',
                        ]
                          .filter(Boolean)
                          .join(' ');
                        return (
                          <li key={session.slug}>
                            <Link
                              href={hrefFor({ page: 'session', slug: session.slug })}
                              className={cardClass}
                            >
                              <b className="num">{String(num).padStart(2, '0')}</b>
                              <span className="lesson-title">
                                {copy.title}
                                {done && ' '}
                                {done && (
                                  <span className="lesson-status done">
                                    {ui.session.statusDone}
                                  </span>
                                )}
                              </span>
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
          </section>
        );
      })}

      <div className="contents">
        <div className="path-footer-links">
          <Link href={hrefFor({ page: 'library' })} className="toc-review">
            {ui.pathLibraryLink}
          </Link>
          <span className="muted" aria-hidden="true">
            ·
          </span>
          <Link href={hrefFor({ page: 'concepts' })} className="toc-review">
            {ui.pathConceptsLink}
          </Link>
        </div>
        <aside className="board">
          <h2>{ui.pathArpeggiosTitle}</h2>
          <p className="prose muted">{ui.pathArpeggiosBody}</p>
          <div>
            <Link href={hrefFor({ page: 'arpeggios' })} className="toc-review">
              {ui.pathArpeggiosLink}
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
