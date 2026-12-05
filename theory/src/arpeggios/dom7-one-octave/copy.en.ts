import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Dominant 7th arpeggio — 1 octave (1–3–5–♭7)',
  summary:
    'Add the ♭7 one whole step below the octave root to turn a major triad into a four-note dominant 7th arpeggio with strong pull back to the root.',
  howItWorks: [
    'A dominant 7th chord expands a major triad (1 – 3 – 5) to four notes by adding the ♭7: 1 – 3 – 5 – ♭7. In A7 that adds G to A – C♯ – E.',
    'Compare A7 directly with the A major triad in the shape picker: the triad sounds settled, while the ♭7 creates tension against the 3rd that pulls strongly back to the root (and in a progression, V7 leans straight into I).',
    'On the neck, the ♭7 always sits two frets (one whole step) below the octave root on string 4, so spotting the root immediately shows you where the ♭7 lives.',
  ],
  variants: {
    a7: 'A7 (fret 5)',
    a: 'A triad (compare)',
    e7: 'E7 (open)',
    g7: 'G7 (fret 3)',
    d7: 'D7 (fret 10)',
  },
  fretboardNote:
    'Root (1) is blue on strings 6 and 4, and ♭7 is amber two frets (one whole step) lower on string 4; the 3rd is white and the 5th is grey. Switch to A triad to compare the three-note shape.',
  patternNote:
    'Run the one-octave pattern (1 – 3 – 5 – ♭7 – 1) Up, Down, or Up–down as eighth notes, two per beat, straight or Shuffle, and adjust the tempo to keep every note even.',
  backingNote:
    'Apply it over the I7 – IV7 – V7 – I7 blues shuffle vamp (A7 – D7 – E7 – A7 by default) and switch keys between A, E, G, and D.',
};
