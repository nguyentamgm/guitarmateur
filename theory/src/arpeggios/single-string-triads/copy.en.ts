import type { ArpeggioCopy } from '../types';

export const en: ArpeggioCopy = {
  title: 'Major and minor triads on one string (strings 1 & 2)',
  summary:
    'Play 1 – 3 – 5 and 1 – ♭3 – 5 along a single string to hear semitone distances directly without relying on vertical shapes.',
  howItWorks: [
    'On one string, every fret is one semitone, so you feel the chord intervals directly: a major triad moves +4 semitones (1 to 3), +3 semitones (3 to 5), and +5 semitones to the octave (1).',
    'A minor triad reverses those first two intervals to +3 then +4 semitones (1 to ♭3, then ♭3 to 5), so only the 3rd shifts down one fret—compare E (0 – 4 – 7 – 12) with Em (0 – 3 – 7 – 12) on string 1.',
    'Move the same horizontal spacing onto string 2 from fret 1 for C (1 – 5 – 8 – 13) and Cm (1 – 4 – 8 – 13), breaking the habit of playing only vertical shapes.',
  ],
  variants: {
    e1: 'E · string 1',
    em1: 'Em · string 1',
    c2: 'C · string 2',
    cm2: 'Cm · string 2',
  },
  fretboardNote:
    'Only the target string (1 or 2) sounds; mute the other five strings. Root (1) appears at both ends of the octave in blue.',
  patternNote:
    'Slide cleanly up and down one string, one note per beat (1 – 3 – 5 – 1 or 1 – ♭3 – 5 – 1); switch between major and minor to hear the 3rd move by one fret.',
  backingNote:
    'Play over I – IV – V – I (C – F – G – C by default) using only string 1 or string 2 to connect each chord’s 1 – 3 – 5 horizontally, or switch keys to G or A.',
};
