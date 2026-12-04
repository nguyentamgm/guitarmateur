import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Major triad — root position (1–3–5) on strings 1–2–3',
  summary:
    'Shrink the A-shape barre chord down to the top three strings to play a movable 1 – 3 – 5 major triad anywhere on the neck.',
  howItWorks: [
    'Take only strings 3, 2, and 1 of the A-shape barre chord (C at fret 3: x-3-5-5-5-3): string 3 carries the root (1), string 2 carries the major 3rd (3), and string 1 carries the 5th (5).',
    'At fret 5 (C major: C – E – G), you fret 5 – 5 – 3 across strings 3 – 2 – 1; slide the exact same shape to fret 7 for D or fret 12 for G.',
    'Because the root sits on string 3, locating any root note on the G string lets you place this compact 3-note triad on demand over a backing track.',
  ],
  variants: {
    c: 'C (fret 5)',
    d: 'D (fret 7)',
    g: 'G (fret 12)',
    a: 'A (fret 2)',
  },
  fretboardNote:
    'This triad uses only strings 3, 2, and 1; mute strings 6, 5, and 4. Root (1) is blue on string 3, the 3rd is white on string 2, and the 5th is grey on string 1.',
  patternNote:
    'Arpeggiate strings 3 – 2 – 1 (Up, Down, Up–down) while keeping the bass strings quiet, then switch variants to hear the same shape at frets 5, 7, 12, and 2.',
  backingNote:
    'Play over the I – IV – V – I progression (G – C – D – G by default), shifting this single shape to match each chord’s root on string 3.',
};
