import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Major triad — root position and inversions on strings 1–2–3',
  summary:
    'Map all three major triad grips (A, E, and D shapes) up strings 3 – 2 – 1, then connect I – IV – V – I inside four frets without jumping along the neck.',
  howItWorks: [
    'An inversion keeps the same three chord tones (1 – 3 – 5) while changing which note sits on the bottom: root on the lowest string is root position, 3rd on the bottom is inversion 1, and 5th on the bottom is inversion 2.',
    'On strings 3 – 2 – 1, those three orders come from three familiar CAGED grips:',
    [
      'Root position (1 – 3 – 5): top of the A shape, root on string 3.',
      'Inversion 1 (3 – 5 – 1): top of the E shape, mini-barre on strings 1–2 with root on string 1.',
      'Inversion 2 (5 – 1 – 3): the open D-shape triangle moved up the neck, root on string 2.',
    ],
    'Along one chord in C major (C – E – G), the three shapes climb the neck in order: 5 – 5 – 3 (frets 3–5), 9 – 8 – 8 (frets 8–9), and 12 – 13 – 12 (frets 12–13).',
    'Their real payoff appears on chord changes: instead of sliding one root shape from fret 5 to frets 10 and 12 on C – F – G – C, you stay inside frets 3–6:',
    [
      'C root position: 5 – 5 – 3 (root on string 3).',
      'F inversion 2: 5 – 6 – 5 (keeping shared C on string 3, root on string 2).',
      'G inversion 1: 4 – 3 – 3 (root on string 1), then back to C (5 – 5 – 3).',
    ],
  ],
  variants: {
    all: 'C · 3 shapes up the neck',
    changes: 'I–IV–V–I · C–F–G–C (frets 3–6)',
    root: 'Root (1–3–5 · A shape)',
    inv1: 'Inversion 1 (3–5–1 · E shape)',
    inv2: 'Inversion 2 (5–1–3 · D shape)',
  },
  fretboardNote:
    'Strings 6, 5, and 4 stay muted (×). Compare the 3-position climb along C (frames 1, 2, 3) with the compact I–IV–V–I box in frets 3–6—press Start on I–IV–V–I to watch the root (blue) jump from string 3 (C) to string 2 (F) and string 1 (G).',
  patternNote:
    'Eight eighth notes per 4/4 bar in Straight or Shuffle feel: Up (3–2–1–3–2–1–3–2) and Down (1–2–3–1–2–3–1–2) drill 3+3+2 cross-picking accents, while Up–down (3–2–1–2 × 2) plays a steady 4/4 wave. Loop one grip to build right-hand speed, then run the 4-bar climb and the I–IV–V–I changes.',
  backingNote:
    'Play the I–IV–V–I (C – F – G – C) pattern directly over the default C backing in frets 3–6, or climb all three shapes on bar 1 and bar 4. Then switch keys to G, D, or A and relocate each chord’s nearest inversion around one fret zone (for example, in G around frets 3–5: G inv 1 at 4–3–3, C root at 5–5–3, D inv 2 at 2–3–2 or root at 7–7–5).',
};
