import { Takeaways } from '@shared/ui/controls';
import { fill } from '../i18n';
import { conceptName, lessonNeighbours, type Lesson } from '../lessons';
import { useTheory } from './context';
import { LessonScene } from './lessons/LessonScene';
import { Link } from './Link';
import { hrefFor } from './router';
import { TrainerLink } from './TrainerLink';
import { vamp } from './trainerLink';

export function LessonPage({ lesson }: { lesson: Lesson }) {
  const { ui, lang } = useTheory();
  const copy = lesson.copy[lang];
  const { prev, next } = lessonNeighbours(lesson.slug);
  const practice = lesson.practice;
  return (
    <main className="wrap">
      <section className="hero">
        <Link href={hrefFor({ page: 'library' })} className="back">
          {ui.backToContents}
        </Link>
        <h1>{copy.title}</h1>
        <p className="lead">{copy.lead}</p>
        <ol className="steps-index">
          {lesson.steps.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>
                <b>{i + 1}</b> {copy.steps[s.id]!.title}
              </a>
            </li>
          ))}
        </ol>
      </section>

      {lesson.steps.map((s, i) => {
        const step = copy.steps[s.id]!;
        return (
          <section key={s.id} id={s.id} className="step">
            <div className="step-head prose">
              <span className="num">
                {[fill(ui.stepLabel, { n: i + 1 }), ...s.concepts.map((id) => conceptName(id, lang))].join(' · ')}
              </span>
              <h2>{step.title}</h2>
            </div>
            <div className="text prose">
              {step.body.map((p, k) => (
                <p key={k}>{p}</p>
              ))}
            </div>
            <LessonScene slug={lesson.slug} step={s.id} copy={copy.scene} />
            <Takeaways
              className="prose"
              rows={[
                { label: ui.takeaway, text: step.takeaway },
                { label: ui.tryIt, text: step.tryIt },
              ]}
            />
          </section>
        );
      })}

      <section className="step">
        <div className="step-head prose">
          <span className="eyebrow">{ui.notYetEyebrow}</span>
          <h2>{copy.notYetTitle}</h2>
        </div>
        <p className="prose muted">{copy.notYetIntro}</p>
        <div className="skip">
          {copy.notYet.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.why}</p>
            </div>
          ))}
        </div>
      </section>
      <nav className="lesson-nav" aria-label={ui.lessonNavLabel}>
        {practice && (
          <TrainerLink
            trainerKey={practice}
            chords={practice.chords ?? vamp(practice)}
            tempoBpm={practice.tempoBpm}
            boxes={practice.boxes}
            swing={practice.swing}
            progressionKey={lesson.slug}
            label={ui.lessonPractice}
          />
        )}
        <div className="lesson-nav-links">
          {prev && (
            <Link href={hrefFor({ page: 'lesson', slug: prev.slug })} className="lesson-nav-card prev">
              <span className="eyebrow">{ui.prevLesson}</span>
              <span className="lesson-title">{prev.copy[lang].title}</span>
            </Link>
          )}
          {/* The last lesson goes back to the library instead. */}
          <Link href={hrefFor(next ? { page: 'lesson', slug: next.slug } : { page: 'library' })} className="lesson-nav-card next">
            <span className="eyebrow">{next ? ui.nextLesson : ui.navLessons}</span>
            <span className="lesson-title">{next ? next.copy[lang].title : ui.libraryTitle}</span>
          </Link>
        </div>
      </nav>
      <footer className="foot">{ui.lessonFooter}</footer>
    </main>
  );
}
