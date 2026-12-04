import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Major 7th and minor 7th arpeggios (1–3–5–7 and 1–♭3–5–♭7)',
  summary:
    'Complete the three core 7th chords: pair the smooth major 7th (1 – 3 – 5 – 7) with the warm minor 7th (1 – ♭3 – 5 – ♭7) in E and A shapes.',
  howItWorks: [
    'Adding major 7th and minor 7th to dominant 7th completes the three core 7th chords: major 7th (1 – 3 – 5 – 7, such as Cmaj7: C – E – G – B) places the 7th one semitone below the root for a smooth, open sound.',
    'Minor 7th (1 – ♭3 – 5 – ♭7, such as Cm7: C – E♭ – G – B♭, or Am7: A – C – E – G) lowers both the 3rd and 7th by one semitone for a warm sound that sits straight inside minor pentatonic.',
    'Switch between Cmaj7 and Cm7 at fret 8: every 3 and 7 drops one semitone. On strings 4 and 3 that is one fret lower on the same string; the low ♭3 and the top ♭7 move to fret 11 on strings 6 and 2 so your hand stays at fret 8. Then check Am7 inside A minor pentatonic box 1 and the string-5 A shapes for Cmaj7 and Dm7.',
  ],
  variants: {
    'cmaj7-e': 'Cmaj7 · E shape (fret 8)',
    'cm7-e': 'Cm7 · E shape (fret 8)',
    'am7-e': 'Am7 · E shape (box 1)',
    'cmaj7-a': 'Cmaj7 · A shape (fret 3)',
    'dm7-a': 'Dm7 · A shape (fret 5)',
  },
  fretboardNote:
    'Root (1) is blue, 3rd or ♭3 is white, 5th is grey, and 7 or ♭7 is amber (one fret below the root for 7; two frets below for ♭7). In Am7, the surrounding box 1 scale notes appear dimmed.',
  patternNote:
    'Run either 7th arpeggio across two octaves (Up, Down, or Up–down) as even eighth notes, two per beat, adjusting the tempo so the step up to the root (a semitone from 7 in maj7, a whole step from ♭7 in m7) and the string crossings stay clean.',
  backingNote:
    'Play over the ii7 – V7 – Imaj7 – Imaj7 comping loop (Dm7 – G7 – Cmaj7 – Cmaj7 by default) and switch keys between C, G, and F.',
};
