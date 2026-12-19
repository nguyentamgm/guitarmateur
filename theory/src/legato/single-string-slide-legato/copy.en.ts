import type { LegatoCopy } from '../types';

export const en: LegatoCopy = {
  title: 'Moving along one string with slides and legato',
  summary:
    'Shift position along a single string without a gap in the sound: the first finger slides to the next position, and a hammer-on or pull-off carries the line on.',
  howItWorks: [
    'Going up a string, play groups of three scale notes: pick the first, slide the first finger up to the second, hammer-on the third. The slide is the position shift, so the hand arrives at the next position already sounding. The next group starts on the note you just reached.',
    'Going down, mirror it: pick the top note, pull-off to the first finger, then slide that finger down to the next note.',
    [
      'Slide: keep the finger pressed as it moves, with the same pressure from fret to fret, and stop exactly on the new fret.',
      'The thumb travels with the hand behind the neck; do not stretch from a fixed thumb.',
      'Only the string you play should sound: rest the side of the picking hand on the thicker (lower-pitched) strings, and let the underside of the fretting fingers lie lightly on the thinner strings.',
    ],
    'What to listen for: no gap and no extra pick on the slide, and the hammered note after it as loud as the slide.',
  ],
  levels: [
    'Eighths up string 1 from the root: two groups, then hold the fifth with vibrato. Straight or shuffle.',
    'Triplets on string 2, one group a beat: four groups up and four down, sliding \\ on the way back.',
    'Sixteenths down string 3 from the root an octave up: pull-offs and slides down, landing on the root on beat 1 with vibrato.',
  ],
  fretboardNote:
    'Every note of the line on its one string. Switch to Fingers: the first finger does every slide, so it plays the first two notes of each group.',
  patternNote:
    '/ is a slide up, \\ a slide down, both without a new pick; h and p are hammer-ons and pull-offs. Each group starts with a pick.',
  backingNote:
    'Over ♭VII – i – ♭VI – i (G – Am – F – Am in A): at level 3 the line lands on the root just as the i chord comes back.',
};
