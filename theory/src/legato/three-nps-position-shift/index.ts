import type { NeckNote, StringNumber } from '../../core/fretboard';
import type { NoteName } from '../../core/music';
import { chordsIn, line, MINOR_ROCK, npsPositions, phrase, positionFrame, type NpsPosition, type Slot } from '../build';
import type { LegatoExercise, LegatoLevelId, LegatoPhrase } from '../types';
import { en } from './copy.en';
import { vi } from './copy.vi';

/** A note with the position whose fingering plays it, and whether the hand slides onto it. */
interface Step {
  readonly note: NeckNote;
  readonly pos: NpsPosition;
  readonly slide?: boolean;
}

const up = (pos: NpsPosition, s: StringNumber): Step[] => pos.on(s).map((note) => ({ note, pos }));
const down = (pos: NpsPosition, s: StringNumber): Step[] => up(pos, s).reverse();
/** The note the slide reaches: the top of the string in the position above, or the bottom below. */
const slideUp = (to: NpsPosition, s: StringNumber): Step => ({ note: to.on(s)[2], pos: to, slide: true });
const slideDown = (to: NpsPosition, s: StringNumber): Step => ({ note: to.on(s)[0], pos: to, slide: true });

/**
 * Climb the neck through neighbouring 3NPS positions: at the top of a string, the finger slides one
 * scale step on to the next position's top note, and the next string starts in that position.
 * 1. Triplets, positions 1 → 2 with a slide on string 4.
 * 2. Triplets, positions 1 → 2 → 3, slides on string 4 and string 2.
 * 3. Sixteenths up the same way and back down with slides \, from a pickup on beat 3 to the root
 *    on beat 1 of bar 4.
 */
export function positionShiftPhrase(tonic: NoteName, level: LegatoLevelId): LegatoPhrase {
  const [p1, p2, p3] = npsPositions(tonic, 1, 3) as [NpsPosition, NpsPosition, NpsPosition];
  let steps: Step[];
  if (level === 1) {
    steps = [...up(p1, 6), ...up(p1, 5), ...up(p1, 4), slideUp(p2, 4), ...up(p2, 3), ...up(p2, 2), ...up(p2, 1)];
  } else {
    steps = [...up(p1, 6), ...up(p1, 5), ...up(p1, 4), slideUp(p2, 4), ...up(p2, 3), ...up(p2, 2), slideUp(p3, 2), ...up(p3, 1)];
    if (level === 3) {
      steps.push(
        ...down(p3, 1).slice(1),
        ...down(p3, 2),
        slideDown(p2, 2),
        ...down(p2, 3),
        ...down(p2, 4),
        slideDown(p1, 4),
        ...down(p1, 5),
        ...down(p1, 6),
      );
    }
  }
  const notes = steps.map((s) => s.note);
  const fingers = steps.map((s) => s.pos.finger(s.note));
  const slides = new Set(steps.flatMap((s, i) => (s.slide ? [i] : [])));
  const frames = (level === 1 ? [p1, p2] : [p1, p2, p3]).map(positionFrame);
  const last = notes.length - 1;
  if (level !== 3) {
    const slots: Slot[] = notes.map((_, i) => ({ cell: i, cells: i === last ? 24 - last : 1, vibrato: i === last || undefined }));
    return phrase(line(notes, slots, { fingers, slides }), 3, { frames, targets: [last] });
  }
  // Start on beat 3 and hold the top note three sixteenths, so the root falls on bar 4, beat 1.
  const top = steps.findIndex((s) => s.note.string === 1 && s.note.fret === p3.on(1)[2].fret);
  const slots: Slot[] = notes.map((_, i) => {
    if (i === last) return { cell: 48, cells: 8, vibrato: true };
    if (i < top) return { cell: 8 + i, cells: 1 };
    if (i === top) return { cell: 8 + i, cells: 3 };
    return { cell: 10 + i, cells: 1 };
  });
  return phrase(line(notes, slots, { fingers, slides }), 4, { frames, targets: [last], chords: chordsIn(tonic, MINOR_ROCK.bars) });
}

export const threeNpsPositionShift: LegatoExercise = {
  slug: 'three-nps-position-shift',
  group: 'threePerString',
  sessions: ['three-notes-per-string'],
  concepts: ['legato', 'three-notes-per-string'],
  keys: ['A', 'B', 'C', 'G'],
  levels: [
    { level: 1, subdivision: 3, bpm: 60, goalBpm: 96 },
    { level: 2, subdivision: 3, bpm: 60, goalBpm: 104 },
    { level: 3, subdivision: 4, bpm: 60, goalBpm: 96 },
  ],
  phrase: ({ tonic, level }) => positionShiftPhrase(tonic, level),
  backing: MINOR_ROCK,
  copy: { en, vi },
};
