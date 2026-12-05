import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Open chords G and D (key of G frame)',
  summary:
    'Switch your picking hand between 6-string G and 4-string D so every arpeggio starts cleanly on the chord’s root.',
  howItWorks: [
    'G (1 – 3 – 5: G – B – D) spans all six strings from its low root on string 6 fret 3.',
    'D (1 – 3 – 5: D – F♯ – A) starts from open string 4 and mutes strings 6 and 5 so low E and A do not muddy the bass.',
    'Training your picking hand to move accurately between string 6 (G) and string 4 (D) locks in the core I–V movement in G major.',
  ],
  variants: {
    g: 'G (6 strings)',
    d: 'D (4 strings)',
  },
  fretboardNote:
    'G uses all six strings; D mutes strings 6 and 5 (×). Root (1) is blue, the 3rd is white, and the 5th is grey.',
  patternNote:
    'Notice where your pick starts: string 6 for G, string 4 for D. Practise Up, Down, and Up–down cleanly.',
  backingNote:
    'Follow the I – V – I – V loop (G – D – G – D) and aim each bar’s beat 1 at the chord’s root string, or switch keys to D or A.',
};
