import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Dominant 7th arpeggio — 2 octaves (E shape and A shape)',
  summary:
    'Extend the dominant 7th arpeggio (1 – 3 – 5 – ♭7) across two full octaves in the E shape (string 6 root) and A shape (string 5 root) to cover the whole neck in one position.',
  howItWorks: [
    'Extending the one-octave dominant 7th arpeggio across two octaves stacks two copies of 1 – 3 – 5 – ♭7 into nine notes: 1 – 3 – 5 – ♭7 – 1 – 3 – 5 – ♭7 – 1.',
    'In the E shape (string 6 root), the lower octave mirrors the one-octave pattern on strings 6–4, then the upper octave continues across strings 4–1 with the second ♭7 three frets above the root fret on string 2 and the top root on string 1.',
    'In the A shape (string 5 root), the arpeggio spans strings 5–1 (string 6 is muted): 1 and 3 sit on string 5, the first ♭7 sits straight on the root fret on string 3, and the upper octave finishes with 5 – ♭7 – 1 along string 1.',
  ],
  variants: {
    'a7-e': 'A7 · E shape (fret 5)',
    'd7-a': 'D7 · A shape (fret 5)',
    'g7-e': 'G7 · E shape (fret 3)',
    'a7-a': 'A7 · A shape (fret 12)',
  },
  fretboardNote:
    'Root (1) is blue across all three octaves, 3rd is white, 5th is grey, and both ♭7 notes are amber. Switch between A7 · E shape and D7 · A shape to see how I7 and IV7 share the fret-5 position.',
  patternNote:
    'Run all nine notes across both octaves (Up, Down, or Up–down) as eighth notes, two per beat, straight or Shuffle, and set the tempo to keep string crossings and the stretch on string 1 clean.',
  backingNote:
    'Play either two-octave shape over the dominant 7th shuffle backing (A7 – D7 – E7 – A7 by default) and switch keys between A, G, and D.',
};
