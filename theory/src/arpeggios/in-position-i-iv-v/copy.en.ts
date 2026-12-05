import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'In-position chord changes: I – IV – V in four frets',
  summary:
    'Play I – IV – V – I without sliding up and down the neck by finding every 1 – 3 – 5 inside one four-fret box.',
  howItWorks: [
    'Sliding the same E shape up the neck for every chord forces big left-hand jumps: fret 3 for G, fret 8 for C, fret 10 for D.',
    'Instead, stay in one four-fret range (frets 2–5 in G major) and locate the 1 – 3 – 5 of all three chords stacked in the same place: G (E-shape area), C (A-shape area), and D (C-shape area).',
    'Compare the combined map with each chord on its own, then switch Start on and Direction in the 4-bar tab below.',
  ],
  variants: {
    flow: 'I – IV – V – I (G–C–D–G)',
    i: 'I · G (frets 2–5)',
    iv: 'IV · C (frets 2–5)',
    v: 'V · D (frets 2–5)',
  },
  fretboardNote:
    'Every variant stays inside the same fixed four-fret box (frets 2–5). Switch between I, IV, and V to see their 1 – 3 – 5 notes stack in place; pick 3rd or 5th below to highlight those start notes in amber.',
  patternNote:
    'Four bars in 4/4 (I – IV – V – I), eight eighth notes per chord, without moving your hand out of frets 2–5. Combine Up, Down, or Up–down with Start on (Root (1), 3rd, or 5th); when a chord runs out of notes in the box, the line turns around to fill its bar.',
  backingNote:
    'Loop I – IV – V – I over the backing and switch keys between G, C, and A while keeping your hand inside one four-fret box.',
};
