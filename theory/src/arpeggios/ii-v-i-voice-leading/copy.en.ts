import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Voice leading on ii – V7 – I (Dm7 → G7 → Cmaj7)',
  summary:
    'Connect ii7 – V7 – Imaj7 inside one four-fret box using guide tones: drop each chord’s ♭7 down one fret to land on the next chord’s 3rd.',
  howItWorks: [
    'Through a ii – V7 – I progression (Dm7 – G7 – Cmaj7 in C major), you can connect every chord inside one four-fret position (frets 7–10) without jumping along the neck.',
    'Each chord’s ♭7 steps down by one fret (one semitone) to become the 3rd of the next chord:',
    [
      'Dm7 → G7: C (♭7 of Dm7) drops to B (3rd of G7) on string 4 frets 10 → 9.',
      'G7 → Cmaj7: F (♭7 of G7) drops to E (3rd of Cmaj7) on string 3 frets 10 → 9.',
    ],
    'Switch between the 4-bar ii – V7 – I loop and each single change (ii7 → V7 or V7 → Imaj7), and practise reversing direction across bar lines from either the 3rd or the ♭7.',
  ],
  variants: {
    flow: 'ii – V7 – I (Dm7–G7–Cmaj7)',
    'ii-v': 'ii7 → V7 · Dm7 → G7',
    'v-i': 'V7 → Imaj7 · G7 → Cmaj7',
  },
  fretboardNote:
    'Inside frets 7–10, all tones of Dm7, G7, and Cmaj7 stack in place. Dashed halos and connecting lines mark the ♭7 → 3 guide-tone resolutions (string 4 frets 10 → 9 for Dm7 → G7, and string 3 frets 10 → 9 for G7 → Cmaj7).',
  patternNote:
    'Four quarter notes per bar alternating direction across each bar line (Up → down or Down → up). Choose Start on (3rd or ♭7) and adjust the tempo.',
  backingNote:
    'Solo over the jazz comping ii7 – V7 – Imaj7 – Imaj7 loop and switch keys between C, G, and F while aiming for each ♭7 → 3 resolution.',
};
