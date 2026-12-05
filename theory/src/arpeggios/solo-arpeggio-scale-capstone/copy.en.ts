import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Soloing over changes: arpeggio frame, scale bridges',
  summary:
    'Put the whole method together over I – vi – IV – V: target chord tones on strong beats (1, 3), reverse smoothly across bar lines, and bridge weak beats (2, 4) with the major pentatonic and major scale.',
  howItWorks: [
    'Real solos weave two threads together: arpeggios give you clear target notes on strong beats (1 and 3) at every chord change, while the scale fills weak beats (2 and 4) with smooth passing notes.',
    'Instead of jumping back to the root each bar, voice leading lets your line reverse direction naturally across the bar line so the end of one chord steps straight into the next.',
    'Inside G major (frets 2–5), G major pentatonic (1 – 2 – 3 – 5 – 6) covers I (G) and vi (Em), while the major scale’s 4 (C) and 7 (F♯) become the key target notes when IV (C) and V (D) arrive.',
  ],
  variants: {
    flow: 'I – vi – IV – V (G–Em–C–D)',
    i: 'I · G (frets 2–5)',
    vi: 'vi · Em (frets 2–5)',
    iv: 'IV · C (frets 2–5)',
    v: 'V · D (frets 2–5)',
  },
  fretboardNote:
    'The G major scale (frets 2–5) sits dimmed in the background. Switch between I (G), vi (Em), IV (C), and V (D) to light up each chord’s triad (1 in blue, 3rd or ♭3 in white, 5th in grey) inside the same four-fret position.',
  patternNote:
    'Eight quarter-note bars over two passes of I – vi – IV – V: chord tones land on beats 1 and 3 while scale passing notes fill beats 2 and 4. Try Up–down for the full climbing-and-descending voice-led arc, or adjust the tempo.',
  backingNote:
    'Solo over the I – vi – IV – V backing in G (or switch keys to A and C), landing arpeggio target notes on strong beats and connecting changes with scale passing notes.',
};
