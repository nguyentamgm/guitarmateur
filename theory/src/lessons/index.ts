/** Every lesson, in library order. Add a lesson here, give it scenes in theory/src/ui and list it in public/sitemap.xml. */
import type { Lesson } from './types';
import { barre } from './barre';
import { blues } from './blues';
import { chordTable } from './chord-table';
import { chords } from './chords';
import { electric } from './electric';
import { fretboard } from './fretboard';
import { keys } from './keys';
import { solo } from './solo';
import { majorScale } from './major-scale';
import { pentatonic } from './pentatonic';
import { pentatonicMap } from './pentatonic-map';
import { rhythm } from './rhythm';
import { threePerString } from './three-per-string';

export * from './types';
export { CONCEPT_NAMES, conceptName } from './concepts';
export {
  CONCEPT_GLOSSARY,
  CONCEPT_GROUPS,
  conceptsInGroup,
  findConceptEntry,
  type ConceptEntry,
  type ConceptEntryCopy,
  type ConceptGroupId,
} from './conceptsGlossary';
export { barre } from './barre';
export { blues } from './blues';
export { chordTable } from './chord-table';
export { chords } from './chords';
export { electric } from './electric';
export { fretboard } from './fretboard';
export { keys } from './keys';
export { solo } from './solo';
export { majorScale } from './major-scale';
export { pentatonic } from './pentatonic';
export { pentatonicMap } from './pentatonic-map';
export { rhythm } from './rhythm';
export { threePerString } from './three-per-string';

export const LESSONS: readonly Lesson[] = [
  fretboard as Lesson,
  rhythm as Lesson,
  majorScale as Lesson,
  pentatonicMap as Lesson,
  pentatonic as Lesson,
  blues as Lesson,
  electric as Lesson,
  chords as Lesson,
  barre as Lesson,
  chordTable as Lesson,
  keys as Lesson,
  solo as Lesson,
  threePerString as Lesson,
];

export const findLesson = (slug: string): Lesson | undefined => LESSONS.find((l) => l.slug === slug);

/** The lessons before and after `slug` in `LESSONS`; none at either end. */
export function lessonNeighbours(slug: string): { prev?: Lesson; next?: Lesson } {
  const i = LESSONS.findIndex((l) => l.slug === slug);
  if (i < 0) return {};
  return { prev: LESSONS[i - 1], next: LESSONS[i + 1] };
}
