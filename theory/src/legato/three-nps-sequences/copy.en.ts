import type { LegatoCopy } from '../types';

export const en: LegatoCopy = {
  title: 'Legato sequences in threes and fours',
  summary:
    'Break the habit of running the scale straight: play the position in groups of three and four, changing string in the middle of a group, and pick only when the line moves to a new string.',
  howItWorks: [
    'A sequence plays the notes of the position in overlapping groups: 1-2-3, 2-3-4, 3-4-5… or 1-2-3-4, 2-3-4-5… Every group starts one note higher than the last, so the line keeps stepping back before it moves on.',
    [
      'Pick rule: pick only the first note on a new string. Every other note, including the step back inside a string, is a hammer-on or a pull-off.',
      'Because the groups do not match the three notes on each string, the pick lands in a different place in each group.',
      'At level 3, a string reached going up is a hammer-on from nowhere: the finger hammers the new string without a pick. The pick only sounds when the line drops to a lower string.',
    ],
    'A hammer-on from nowhere needs a firm, fast finger right behind the fret, and the other strings muted by the fretting hand, since nothing else stops them ringing.',
  ],
  levels: [
    'Groups of three in triplets: a group a beat, so each group starts on a beat.',
    'Groups of four in sixteenths, up or down: a group a beat again, now four notes to a beat.',
    'Groups of three in sixteenths, coming down: three against four, so the groups move across the beat. New strings reached going up are hammer-ons from nowhere.',
  ],
  fretboardNote: 'Position 1 of natural minor. The sequence walks through all 18 notes, string 6 to string 1.',
  patternNote: 'Picks are marked. At level 3, an "h" with no pick mark on a new string is a hammer-on from nowhere.',
  backingNote: 'A rock beat on i – ♭VI – ♭VII – i. Change key to move the position.',
};
