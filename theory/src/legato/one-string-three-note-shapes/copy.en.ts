import type { LegatoCopy } from '../types';

export const en: LegatoCopy = {
  title: 'Three-note shapes along one string',
  summary:
    'Walk the natural minor scale up one string in windows of three notes. The shape under the hand changes as you go: whole–half, half–whole, whole–whole.',
  howItWorks: [
    'Take three neighbouring notes of the scale on one string: pick the first, hammer-on the other two. Then move the window up one note and do it again. The fret gaps change as the window moves, so the hand has to change shape without stopping.',
    [
      'Whole–half (2 + 1 frets): fingers 1-3-4. In A minor, A–B–C.',
      'Half–whole (1 + 2 frets): fingers 1-2-4. B–C–D.',
      'Whole–whole (2 + 2 frets): fingers 1-2-4 with the hand stretched over five frets. C–D–E.',
    ],
    'Each new window is picked on the beat: the hand jumps there while the pick plays, and the hammer-ons follow. On the way down, pick the top note and pull-off twice.',
    'Listen for three even notes per pick, never a loud first note and two weak ones. Keep the other strings quiet: rest the picking hand on the thicker (lower-pitched) strings, and let the first finger lie lightly across the thinner strings.',
  ],
  levels: [
    'Triplets on string 1: one shape a bar, up with two hammer-ons and down with two pull-offs.',
    'Triplets on string 1: the window moves up a note on every beat for a bar, then back down. The hand moves on the beat.',
    'Sixteenths on string 3: 1-2-3-2 (h–h–p) on each window, moving a note every beat, up an octave and back. Mute strings 1–2 and 4–6.',
  ],
  fretboardNote:
    'Every note the line uses on its string. Switch to Fingers: the middle note of a window moves between finger 2 and 3 as the shape changes.',
  patternNote:
    'Each beat starts with a pick (the mark over the number); the rest of the beat is hammer-ons and pull-offs. Speed up stops at the goal.',
  backingNote:
    'Play it over i – ♭VI – ♭VII – i (Am – F – G – Am in A). Change key to move every window together.',
};
