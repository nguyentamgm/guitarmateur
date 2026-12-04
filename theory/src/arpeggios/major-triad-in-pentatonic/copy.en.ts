import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Major triad inside major pentatonic over I – V – vi – IV',
  summary:
    'Pair the 1 – 3 – 5 major triad frame with the 1 – 2 – 3 – 5 – 6 major pentatonic: land chord tones on beats 1 and 3 and bridge across I – V – vi – IV with degrees 2 and 6.',
  howItWorks: [
    'Major pentatonic (1 – 2 – 3 – 5 – 6) is a major triad (1 – 3 – 5) with two passing notes (2 and 6) woven around it.',
    'By putting chord tones on strong beats (1 and 3) and degrees 2 and 6 on weak beats (2 and 4), your line stays anchored to the harmony while flowing smoothly between I, V, vi, and IV.',
    'Inside G major (frets 2–5), I (G) and vi (Em) sit completely inside the pentatonic box, while V (D) adds its 3rd (F♯) and IV (C) adds its root (C) right inside the same four frets.',
  ],
  variants: {
    flow: 'I – V – vi – IV (G–D–Em–C)',
    i: 'I · G (frets 2–5)',
    v: 'V · D (frets 2–5)',
    vi: 'vi · Em (frets 2–5)',
    iv: 'IV · C (frets 2–5)',
  },
  fretboardNote:
    'The E-shape major pentatonic box (frets 2–5) is drawn dimmed in the background. Switch between I – V – vi – IV and each chord to light up its 1 – 3 – 5 frame (1 – ♭3 – 5 on vi) inside the same four frets.',
  patternNote:
    'Four quarter-note bars in 4/4 across I – V – vi – IV: chord tones land on strong beats (1 and 3) and pentatonic passing notes (2 and 6) bridge on weak beats (2 and 4). Switch Up, Down, or Up–down and adjust the tempo.',
  backingNote:
    'Solo over the pop I – V – vi – IV backing (G – D – Em – C by default) and switch keys between G, C, and D, aiming strong beats at each chord’s 1 – 3 – 5 inside the major pentatonic box.',
};
