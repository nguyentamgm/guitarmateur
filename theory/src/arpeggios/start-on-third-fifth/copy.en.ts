import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Start on the 3rd or 5th',
  summary:
    'Break the habit of starting every arpeggio on the root: launch lines from the 3rd (or ♭3) or 5th instead.',
  howItWorks: [
    'If every solo line starts on the root (1), it quickly sounds like a finger drill rather than music.',
    'Starting an arpeggio on the 3rd (or ♭3 in a minor chord) puts the chord’s strongest colour right at the start of the phrase; starting on the 5th gives a smooth, open contour.',
    'Compare G major (1 – 3 – 5) and A minor inside box 1 (1 – ♭3 – 5), plus C major, and switch the start note between Root (1), 3rd, and 5th.',
  ],
  variants: {
    'g-e': 'G · E shape (frets 2–5)',
    'am-box1': 'Am · box 1 (frets 5–8)',
    'c-e': 'C · E shape (frets 7–10)',
  },
  fretboardNote:
    'All chord tones in the position are lit against the dimmed pentatonic box. Root (1) is blue, 3rd or ♭3 is white, and 5th is grey; when you pick 3rd or 5th below, those start notes turn amber.',
  patternNote:
    'Pick Start on (Root (1), 3rd, or 5th) and combine it with Up, Down, or Up–down in steady eighth notes. Up starts on the lowest note of the chosen degree in the position; Down starts on the highest one and walks down from there.',
  backingNote:
    'Loop the I – V – vi – IV pop/rock progression (G – D – Em – C by default) and switch keys between G and C. Am gives a different, minor loop: i – v – VI – iv (Am – Em – F – Dm). In every key, start each phrase on the 3rd or 5th of the new chord.',
};
