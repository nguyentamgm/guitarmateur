import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Combining dominant 7th arpeggios with the minor blues scale',
  summary:
    'Blend the grit of minor blues box 1 (1 – ♭3 – 4 – ♭5 – 5 – ♭7) with each dominant 7th chord’s major 3rd and ♭7 across I7 – IV7 – V7.',
  howItWorks: [
    'A classic blues lead sound blends two ingredients: the minor blues scale (1 – ♭3 – 4 – ♭5 – 5 – ♭7) for grit, and the major 3rd from each dominant 7th arpeggio (1 – 3 – 5 – ♭7) right on the chord change.',
    'Inside A minor blues box 1 (frets 5–8), passing through ♭5 → 5 (E♭ → E) and ♭3 → 3 (C → C♯) brings out A7’s major 3rd and ♭7 (G) without leaving the four-fret box.',
    'When the chords move to IV7 (D7) and V7 (E7), the scale’s ♭3 (C) becomes D7’s ♭7 right next to its 3rd (F♯ at fret 7), and the scale’s 4 (D) becomes E7’s ♭7 next to its 3rd (G♯ at fret 6).',
  ],
  variants: {
    flow: 'I7 – IV7 – V7 – I7 (A7–D7–E7–A7)',
    i7: 'I7 · A7 (frets 5–8)',
    iv7: 'IV7 · D7 (frets 5–8)',
    v7: 'V7 · E7 (frets 5–8)',
  },
  fretboardNote:
    'Minor blues box 1 (1 – ♭3 – 4 – ♭5 – 5 – ♭7) is drawn dimmed in the background. Switch between I7 (A7), IV7 (D7), and V7 (E7) to highlight each chord’s 1 (blue), 3rd (white), 5th (grey), and ♭7 (amber) inside the same four frets.',
  patternNote:
    'Eighth-note blues lines weaving ♭5 → 5 and ♭3 → 3 into I7, IV7, and V7 across the four-fret box. Switch Shuffle or 4/4 straight, pick Up, Down, or Up–down, and adjust the tempo.',
  backingNote:
    'Solo over the 12-bar blues shuffle in A (or switch keys to E and G). The I7 – IV7 – V7 – I7 tab is a 4-bar sketch, not the 12-bar form, so playing it straight through puts IV7’s line in bar 2 while the backing is still on I7. Instead, play the one-chord lines in the backing’s order: I7 I7 I7 I7 | IV7 IV7 I7 I7 | V7 IV7 I7 I7. That is I7 four times, IV7 twice, I7 twice, then V7, IV7, and I7 twice.',
};
