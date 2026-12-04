import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Reverse direction on chord changes (up–down voice leading)',
  summary:
    'Connect I – IV – V – I inside one four-fret box without resetting to the low root: climb one chord, then turn straight down from the nearest tone of the next.',
  howItWorks: [
    'Resetting to the lowest root at every bar line makes a chord progression sound choppy and forces big left-hand jumps.',
    'Instead, stay inside one four-fret window (frets 2–5 in G major, chosen with closestPath()) and reverse direction at each bar line: climb up through bar 1, then step straight down from the nearest tone of bar 2.',
    'In the 4-bar I – IV – V – I loop, G → C holds G (string 4 fret 5), C → D steps down a half step (G → F♯), and D → G steps up a half step (F♯ → G); in the 2-chord V → I pair alone, both bars meet on their shared D (string 2 fret 3).',
  ],
  variants: {
    flow: 'I – IV – V – I (G–C–D–G)',
    'i-iv': 'I → IV · G → C',
    'iv-v': 'IV → V · C → D',
    'v-i': 'V → I · D → G',
  },
  fretboardNote:
    'Inside frets 2–5, switch between the 4-bar loop and each two-chord change. The dashed halo (1) marks the last note of bar 1 and the amber dot (2) marks the nearest start note of bar 2 (1→2 when both share one fret).',
  patternNote:
    'Four quarter notes per bar across I – IV – V – I (or two bars on a single change). Switch between Up → down and Down → up to reverse every bar line, and adjust the tempo.',
  backingNote:
    'Loop I – IV – V – I over the backing in G, C, or D and connect each chord change smoothly inside one four-fret box without jumping back to the low root.',
};
