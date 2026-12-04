import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Minor triad inside minor pentatonic box 1',
  summary:
    'See the minor triad (1 – ♭3 – 5) as the three-note skeleton already sitting inside minor pentatonic box 1, with 4 and ♭7 as passing notes between chord tones.',
  howItWorks: [
    'Minor pentatonic (1 – ♭3 – 4 – 5 – ♭7) is simply a minor triad (1 – ♭3 – 5) with two passing notes (4 and ♭7) added in between.',
    'Inside box 1, the three chord tones (1, ♭3, 5) form the structural frame across all six strings, while 4 connects ♭3 to 5 and ♭7 connects 5 to 1.',
    'Compare Am (frets 5–8), Em (open, frets 0–3), and Gm (frets 3–6), then practise the rhythmic phrase placing chord tones on strong beats (1, 3) and passing notes on weak beats (2, 4).',
  ],
  variants: {
    am: 'Am · box 1 (frets 5–8)',
    em: 'Em · box 1 (frets 0–3)',
    gm: 'Gm · box 1 (frets 3–6)',
  },
  fretboardNote:
    'Minor pentatonic box 1 is drawn across all six strings: the minor triad skeleton (1 – ♭3 – 5) is lit brightly (root 1 in blue, ♭3 in white, 5 in grey), while the two passing notes (4 and ♭7) appear dimmed.',
  patternNote:
    'Four quarter notes per bar in 4/4: chord tones (1, ♭3, 5) land on the strong beats (1 and 3) and pentatonic passing notes (4, ♭7) bridge across the weak beats (2 and 4). Switch Up, Down, or Up–down and adjust the tempo.',
  backingNote:
    'Solo over the rock/blues minor vamp (i – iv, Am Am Dm Dm by default) and switch keys between Am, Em, and Gm. The written phrase spells the i chord, so it fits bars 1–2 as is. When iv arrives (bars 3–4), stay in box 1 but put the box’s 4 and 1 on beats 1 and 3: they are the root and 5th of iv (D and A over Dm).',
};
