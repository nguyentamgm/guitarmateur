import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Minor triad — root position (1–♭3–5) on strings 1–2–3',
  summary:
    'Lower the 3rd of the major top-three-string triad by one fret to play a movable 1 – ♭3 – 5 minor triad anywhere on the neck.',
  howItWorks: [
    'Start from the major triad on strings 3, 2, and 1 (1 – 3 – 5) and move only string 2 down one fret (one semitone) to turn the major 3rd (3) into a minor 3rd (♭3).',
    'At fret 5 (Cm: C – E♭ – G), the frets become 5 – 4 – 3 across strings 3 – 2 – 1; slide that diagonal stair shape to fret 7 for Dm, fret 9 for Em, or fret 2 (2 – 1 – 0) for Am.',
    'Because the root (1) still sits on string 3, finding any chord root on the G string lets you place a clean minor triad on demand.',
  ],
  variants: {
    cm: 'Cm (fret 5)',
    dm: 'Dm (fret 7)',
    em: 'Em (fret 9)',
    am: 'Am (fret 2)',
  },
  fretboardNote:
    'Only strings 3, 2, and 1 sound; keep strings 6, 5, and 4 muted. Root (1) is blue on string 3, ♭3 is white on string 2, and the 5th is grey on string 1.',
  patternNote:
    'Arpeggiate strings 3 – 2 – 1 (Up, Down, Up–down) while muting the bass strings, then switch variants to hear the same shape at frets 5, 7, 9, and 2.',
  backingNote:
    'Play over the i – iv – v – i progression (Am – Dm – Em – Am by default), shifting this single minor triad shape to match each chord’s root on string 3.',
};
