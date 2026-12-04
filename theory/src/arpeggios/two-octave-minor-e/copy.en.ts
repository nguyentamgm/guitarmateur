import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Two-octave minor triad — E shape (minor pentatonic box 1)',
  summary:
    'Connect two octaves of the minor triad (1 – ♭3 – 5) from the string 6 root inside minor pentatonic box 1.',
  howItWorks: [
    'Starting from the root on string 6, the E minor shape places the same three octave landmarks as the major E shape: string 6, string 4 two frets higher, and string 1 at the same fret.',
    'Lowering the 3rd by one semitone from major gives 1 – ♭3 – 5 – 1 – ♭3 – 5 – 1. That places ♭3 three frets above the root on string 6 and straight on the root fret on string 3, so every arpeggio note sits inside minor pentatonic box 1 (with 4 and ♭7 dimmed around it).',
    'In A minor at fret 5 (A – C – E), you climb (5, 8) – 7 – 7 – 5 – 5 – 5 from string 6 to string 1, then move the same shape to fret 0 for E minor or fret 3 for G minor (G – B♭ – D).',
  ],
  variants: {
    am: 'Am (fret 5)',
    em: 'Em (fret 0)',
    gm: 'Gm (fret 3)',
  },
  fretboardNote:
    'All seven arpeggio notes sit inside minor pentatonic box 1: root (1) is blue, ♭3 is white, 5th is grey, and the remaining box 1 scale notes (4 and ♭7) appear dimmed.',
  patternNote:
    'Pick evenly across all six strings, one note per beat (Up, Down, and Up–down); keep the two-note stretch on string 6 and the roll across strings 3, 2, and 1 clean.',
  backingNote:
    'Practise over the minor i – iv – v – i progression (Am – Dm – Em – Am by default) and switch keys between Am, Em, and Gm to align the E-shape arpeggio with each key’s box 1.',
};
