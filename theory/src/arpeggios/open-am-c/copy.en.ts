import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Open chords Am and C (relative pair)',
  summary:
    'Pick the 5-string open Am and C shapes and hear how one finger shift turns a minor chord into its relative major.',
  howItWorks: [
    'Am uses 1 – ♭3 – 5 (A – C – E), and C uses 1 – 3 – 5 (C – E – G). Because they share C and E, they form a relative minor and major pair.',
    'On the neck, string 4 (E), string 2 (C), and string 1 (E) stay untouched. Only one finger moves: from string 3 fret 2 (A) in Am to string 5 fret 3 (C) in C.',
    'Leaving string 6 out keeps the lowest note as each chord’s root (open string 5 for Am, fret 3 string 5 for C).',
  ],
  variants: {
    am: 'Am (1–♭3–5)',
    c: 'C (1–3–5)',
  },
  fretboardNote:
    'String 6 is muted (×). Root (1) is blue, the 3rd (♭3 or 3) is white, and the 5th is grey — notice how the root shifts between the two shapes.',
  patternNote:
    'Pick from string 5 to string 1, one note per beat, skipping string 6. Practise Up, Down, and Up–down at a steady tempo.',
  backingNote:
    'Pick Am and C over Am – C – G – Am to hear how smoothly the relative pair connects, or switch to E minor (Em – G – D – Em).',
};
