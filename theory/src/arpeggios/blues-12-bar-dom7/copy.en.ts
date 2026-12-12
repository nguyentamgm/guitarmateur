import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: '12-bar blues with I7 – IV7 – V7 arpeggios',
  summary:
    'Keep I7, IV7, and V7 in one neck region by pairing the E shape for I7 with the A shape for IV7 and V7 across the 12-bar blues.',
  howItWorks: [
    'In an A 12-bar blues (A7 – D7 – E7), keeping all three chords in the E shape jumps from fret 5 up to fret 10 and 12. Switching IV7 and V7 to the A shape keeps every root around fret 5:',
    [
      'I7 (A7): E shape, root on string 6 fret 5.',
      'IV7 (D7): A shape, root on string 5 fret 5.',
      'V7 (E7): A shape moved up two frets, root on string 5 fret 7.',
    ],
    'Every chord shares the dominant 7th formula (1 – 3 – 5 – ♭7), so the 3rd and ♭7 swap places smoothly at the changes:',
    [
      'A7 → D7: A7’s 3rd (C♯, string 3 fret 6) steps down one semitone to D7’s ♭7 (C, fret 5), while A7’s ♭7 (G, string 2 fret 8) steps down to D7’s 3rd (F♯, fret 7).',
      'D7 → E7: shifting the A shape up two frets places E7’s ♭7 (D) on string 3 fret 7 and 3rd (G♯) on string 2 fret 9 before resolving back into A7.',
    ],
  ],
  variants: {
    blues: '12-bar (A7–D7–E7)',
    i7: 'A7 · I7 (E shape)',
    iv7: 'D7 · IV7 (A shape)',
    v7: 'E7 · V7 (A shape)',
  },
  fretboardNote:
    'Step through A7 (I7), D7 (IV7), and E7 (V7) in the shape picker on the same neck region: watch how the 3rd (white) and ♭7 (amber) shift across strings 3 and 2.',
  patternNote:
    'The 12-bar tab plays eight eighth notes per bar (1 – 3 – 5 – ♭7 – 1 – 3 – 5 – ♭7) in Shuffle feel, switching shapes on IV7 (bars 5–6 and 10) and V7 (bar 9). Practise Up, Down, or Up–down and adjust the tempo.',
  backingNote:
    'Play the I7, IV7, and V7 arpeggios in time over the 12-bar blues shuffle backing in A, or transpose to E and G.',
};
