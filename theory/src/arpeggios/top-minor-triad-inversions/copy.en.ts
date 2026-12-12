import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Minor triad — root position and inversions on strings 1–2–3',
  summary:
    'Lower the 3rd by one semitone across all three top-string triad shapes (Am, Em, and Dm grips), then connect i – iv – v – i inside frets 3–6.',
  howItWorks: [
    'Lowering the 3rd by one semitone in every major grip turns 1 – 3 – 5 into the three minor triad shapes on strings 3 – 2 – 1:',
    [
      'Root position (1 – ♭3 – 5): staircase from the Am shape, root on string 3.',
      'Inversion 1 (♭3 – 5 – 1): flat one-finger barre from the Em shape, root on string 1.',
      'Inversion 2 (5 – 1 – ♭3): the open Dm shape moved up the neck, root on string 2.',
    ],
    'In C minor (C – E♭ – G), the three shapes climb strings 3 – 2 – 1 at 5 – 4 – 3 (frets 3–5), 8 – 8 – 8 (fret 8), and 12 – 13 – 11 (frets 11–13).',
    'On a minor i – iv – v – i progression (Cm – Fm – Gm – Cm), combining all three shapes keeps your hand inside frets 3–6:',
    [
      'Cm root position: 5 – 4 – 3 (root on string 3).',
      'Fm inversion 2: 5 – 6 – 4 (sharing C on string 3, root on string 2).',
      'Gm inversion 1: flat barre 3 – 3 – 3 (root on string 1), then back to Cm (5 – 4 – 3).',
    ],
  ],
  variants: {
    all: 'Cm · 3 shapes up the neck',
    changes: 'i–iv–v–i · Cm–Fm–Gm–Cm (frets 3–6)',
    root: 'Root (1–♭3–5 · Am shape)',
    inv1: 'Inversion 1 (♭3–5–1 · Em shape)',
    inv2: 'Inversion 2 (5–1–♭3 · Dm shape)',
  },
  fretboardNote:
    'Strings 6, 5, and 4 stay muted (×). Switch between the 3-position Cm climb (frames 1, 2, 3) and the compact i–iv–v–i box in frets 3–6—press Start on i–iv–v–i to watch each chord’s triad light up bar by bar.',
  patternNote:
    'Eight eighth notes per 4/4 bar in Straight or Shuffle feel: Up and Down drill 3+3+2 cross-picking across strings 3–2–1, while Up–down plays two 4-note waves per bar. Isolate each shape first—especially the flat barre at fret 8—before running the 4-bar climb and the i–iv–v–i changes.',
  backingNote:
    'Play the i–iv–v–i (Cm – Fm – Gm – Cm) pattern directly over the default C minor backing in frets 3–6. When you switch the backing to A, E, or D (Am, Em, Dm), move the same three-shape cluster to the new key (for example, in Am around frets 2–5: Am root at 2–1–0, Dm inv 2 at 2–3–1, Em inv 1 at 0–0–0 or inv 2 at 4–5–3).',
};
