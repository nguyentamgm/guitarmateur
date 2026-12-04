import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Major triad — inversion 1 and inversion 2 on strings 1–2–3',
  summary:
    'Play the same 1 – 3 – 5 major triad in three inversions up strings 3 – 2 – 1, moving the root across every string.',
  howItWorks: [
    'Every major triad holds the same three notes (1 – 3 – 5). Putting the root on string 3 gives root position (1 – 3 – 5), putting the 3rd on string 3 gives inversion 1 (3 – 5 – 1), and putting the 5th on string 3 gives inversion 2 (5 – 1 – 3).',
    'In C major (C – E – G), the three shapes climb the neck on strings 3 – 2 – 1: root position at 5 – 5 – 3 (root on string 3), inversion 1 at 9 – 8 – 8 (root on string 1), and inversion 2 at 12 – 13 – 12 (root on string 2).',
    'Seeing all three inversions lets you connect nearby chord shapes instead of jumping across the neck for every change.',
  ],
  variants: {
    all: 'C · all 3',
    root: 'Root (1–3–5)',
    inv1: 'Inversion 1 (3–5–1)',
    inv2: 'Inversion 2 (5–1–3)',
  },
  fretboardNote:
    'Root (1) is blue and shifts from string 3 (fret 5) to string 1 (fret 8) and string 2 (fret 13). Keep strings 6, 5, and 4 muted.',
  patternNote:
    'Play all three shapes in order up the neck or isolate one inversion at a time; practise Up, Down, and Up–down.',
  backingNote:
    'Play over I – IV – V – I (C – F – G – C by default), mixing nearby inversions (such as C root at fret 5 with F and G inversions around frets 3–8), or switch keys to G or D.',
};
