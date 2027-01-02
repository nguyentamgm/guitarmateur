/**
 * Legato practice (/theory/legato), separate from the 32 guided sessions. Add exercises in
 * curriculum order here and list each URL in public/sitemap.xml.
 */
import { scaleStepTrills } from './scale-step-trills';
import { oneStringThreeNoteShapes } from './one-string-three-note-shapes';
import { pedalToneLegato } from './pedal-tone-legato';
import { singleStringSlideLegato } from './single-string-slide-legato';
import { pentatonicBoxGroupings } from './pentatonic-box-groupings';
import { bluesRockRepeatingLicks } from './blues-rock-repeating-licks';
import { blueNoteLegato } from './blue-note-legato';
import { pentatonicSlideConnect } from './pentatonic-slide-connect';
import { threeNpsTripletsToSixteenths } from './three-nps-triplets-to-sixteenths';
import { threeNpsSixNoteLoops } from './three-nps-six-note-loops';
import { threeNpsSequences } from './three-nps-sequences';
import { threeNpsPositionShift } from './three-nps-position-shift';
import { hammerOnFromNowhere } from './hammer-on-from-nowhere';
import { wideStretchPentatonic } from './wide-stretch-pentatonic';
import { legatoPhrasingCapstone } from './legato-phrasing-capstone';
import type { LegatoExercise, LegatoGroupId, LegatoLevelId } from './types';

export * from './types';
export { chordsIn } from './build';
export * from './slip';
export * from './echo';
export {
  scaleStepTrills,
  oneStringThreeNoteShapes,
  pedalToneLegato,
  singleStringSlideLegato,
  pentatonicBoxGroupings,
  bluesRockRepeatingLicks,
  blueNoteLegato,
  pentatonicSlideConnect,
  threeNpsTripletsToSixteenths,
  threeNpsSixNoteLoops,
  threeNpsSequences,
  threeNpsPositionShift,
  hammerOnFromNowhere,
  wideStretchPentatonic,
  legatoPhrasingCapstone,
};

export const LEGATO: readonly LegatoExercise[] = [
  scaleStepTrills,
  oneStringThreeNoteShapes,
  pedalToneLegato,
  singleStringSlideLegato,
  pentatonicBoxGroupings,
  bluesRockRepeatingLicks,
  blueNoteLegato,
  pentatonicSlideConnect,
  threeNpsTripletsToSixteenths,
  threeNpsSixNoteLoops,
  threeNpsSequences,
  threeNpsPositionShift,
  hammerOnFromNowhere,
  wideStretchPentatonic,
  legatoPhrasingCapstone,
];

export const findLegato = (slug: string): LegatoExercise | undefined =>
  LEGATO.find((e) => e.slug === slug);

export const legatoOf = (group: LegatoGroupId): LegatoExercise[] =>
  LEGATO.filter((e) => e.group === group);

export function legatoNeighbours(slug: string): { prev?: LegatoExercise; next?: LegatoExercise } {
  const i = LEGATO.findIndex((e) => e.slug === slug);
  if (i < 0) return {};
  return { prev: LEGATO[i - 1], next: LEGATO[i + 1] };
}

/** Where a level's tempo is kept in `theory.tempo`: one last and best tempo per exercise and level. */
export const legatoTempoId = (slug: string, level: LegatoLevelId) =>
  `legato:${slug}:${level}` as const;
