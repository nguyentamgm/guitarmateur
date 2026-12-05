import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Two-octave triads — A shape and C shape (string 5 root)',
  summary:
    'Play major and minor two-octave triads from a string 5 root using the A and C shapes so you are never tied to string 6.',
  howItWorks: [
    'Anchoring on string 5 gives you two movable ways to play a two-octave triad: the A shape reaches up above the root fret, while the C shape reaches back behind it.',
    'Starting from an A-shape barre chord (1 – 5 – 1 – 3/♭3 – 5 on strings 5–1), adding the lower 3rd or ♭3 on string 5 and the high root five frets up on string 1 completes both octaves.',
    'The C shape starts from the same string 5 root and steps across strings 4, 3, and 2 behind the root fret before climbing to the second-octave root on string 1 (1 – 3/♭3 – 5 – 1 – 3/♭3 – 5 – 1). That top root sits five frets above the string 5 root (fret 10 for D, fret 17 for Am), outside the hand position: play the rest of the shape behind the root fret, shift your hand up for the last note, and shift back on the way down.',
  ],
  variants: {
    'c-a': 'C · A shape (fret 3)',
    'd-c': 'D · C shape (fret 5)',
    'dm-a': 'Dm · A shape (fret 5)',
    'am-c': 'Am · C shape (fret 12)',
  },
  fretboardNote:
    'All seven notes sit across strings 5 to 1 (string 6 is muted). Root (1) is blue on strings 5, 3 (A shape) or 2 (C shape), and 1; the 3rd or ♭3 is white and the 5th is grey.',
  patternNote:
    'Run the five-string arpeggio smoothly (Up, Down, and Up–down) at your chosen tempo; notice how D (C shape) and Dm (A shape) both start on string 5 fret 5 and reach string 1 fret 10.',
  backingNote:
    'Practise over I – IV – V – I (C, D) and i – iv – v – i (Am, Dm), and switch keys between C, D, Am, and Dm to connect A-shape and C-shape triads from string 5.',
};
