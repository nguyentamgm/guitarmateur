import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Minor triad — inversion 1 and inversion 2 on strings 1–2–3',
  summary:
    'Lower the 3rd by one fret across all three top-three-string triad inversions to climb the neck with 1 – ♭3 – 5.',
  howItWorks: [
    'Just like major triads, lowering the 3rd by one semitone in every inversion turns 1 – 3 – 5 into minor: root position (1 – ♭3 – 5), inversion 1 (♭3 – 5 – 1), and inversion 2 (5 – 1 – ♭3).',
    'In C minor (C – E♭ – G), the three shapes on strings 3 – 2 – 1 sit at 5 – 4 – 3 (root on string 3), 8 – 8 – 8 (root on string 1), and 12 – 13 – 11 (root on string 2).',
    'Notice the flat barre across fret 8 in inversion 1—one finger covers all three strings while your ear hears ♭3 on the bottom.',
  ],
  variants: {
    all: 'Cm · all 3',
    root: 'Root (1–♭3–5)',
    inv1: 'Inversion 1 (♭3–5–1)',
    inv2: 'Inversion 2 (5–1–♭3)',
  },
  fretboardNote:
    'Root (1) is blue and moves from string 3 (fret 5) to string 1 (fret 8) and string 2 (fret 13), with ♭3 in white and the 5th in grey. Keep strings 6, 5, and 4 muted.',
  patternNote:
    'Arpeggiate all three inversions up the neck or isolate one shape at a time; practise Up, Down, and Up–down (climb up and back down).',
  backingNote:
    'Play over the minor i – iv – v – i progression (Cm – Fm – Gm – Cm by default), so the Cm shapes above fit bar 1 as written; on Fm and Gm, slide one shape to that chord’s root. The shapes and tab always show Cm: if you pick A, E, or D (Am, Em, Dm), move every shape to the new root yourself.',
};
