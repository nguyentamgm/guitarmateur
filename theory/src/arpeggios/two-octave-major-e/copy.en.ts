import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Two-octave major triad — E shape (string 6 root)',
  summary:
    'Connect two octaves of the major triad (1 – 3 – 5) across all six strings in the E shape, anchored on three familiar root octaves.',
  howItWorks: [
    'Starting from the root on string 6, the E shape gives you three octave landmarks right away: string 6, string 4 two frets higher, and string 1 at the same fret as string 6 (two octaves up).',
    'The E-shape barre chord already places 1 – 5 – 1 – 3 – 5 – 1 across the six strings; adding the lower 3rd one fret behind the barre on string 5 completes both octaves (1 – 3 – 5 – 1 – 3 – 5 – 1).',
    'In G major at fret 3 (G – B – D), you climb 3 – (2, 5) – 5 – 4 – 3 – 3 from string 6 to string 1, then slide the exact same shape to fret 5 for A or fret 8 for C.',
  ],
  variants: {
    g: 'G (fret 3)',
    a: 'A (fret 5)',
    c: 'C (fret 8)',
  },
  fretboardNote:
    'All six strings sound inside the E-shape four-fret frame. Root (1) is blue on strings 6, 4, and 1; the 3rd is white and the 5th is grey.',
  patternNote:
    'Pick smoothly across all six strings (Up, Down, and Up–down); keep an even pulse across the two-note shift on string 5 and the G–B crossing.',
  backingNote:
    'Practise over I – IV – V – I (G – C – D – G by default) and switch keys between G, A, and C to shift the whole E shape from its string 6 root.',
};
