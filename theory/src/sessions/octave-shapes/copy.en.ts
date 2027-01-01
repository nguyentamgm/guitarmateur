import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Find the root with octave shapes',
  summary:
    'Start with a root on string 6 and find two higher notes of the same name on strings 4 and 2.',
  goal: 'Recognise an octave by ear and use its shape to find the root higher on the neck.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: [
    'A at fret 5 on string 6 is the root of A minor pentatonic.',
    'Each fret is one semitone.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Pick A at fret 5 on string 6 and hum A an octave higher. Pick the low A again, followed by fret 7 on string 5 (E). Repeat from low A, this time reaching fret 7 on string 4 (A). Which upper note matches the A you sang?',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'From A at fret 5 on string 6, cross to string 4 and move two frets towards the guitar body (+2). Pick fret 7: you hear A again, 12 semitones higher. A fifth spans seven semitones, so a fifth above A gives you E.',
        'From fret 7 on string 4, predict where the next A falls on string 2. This move crosses the G and B strings. They are tuned four semitones apart, while the other adjacent pairs are five apart. Move one extra fret (+3) to make up the difference: A is at fret 10 on string 2. This is the G–B shift.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Play the three As on your guitar: string 6 fret 5, string 4 fret 7, string 2 fret 10, then back down. Start again from G at fret 3 on string 6 and use the same two shapes (+2 to string 4 fret 5, +3 to string 2 fret 8). Sing the next note before picking it to check yourself.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Press Start to hear a root and see its fret on string 6. Play the next two octaves on strings 4 and 2 on your guitar before pressing Show answer. Press Play again to match each of your three notes to the example, and try at least four different roots cleanly.',
      ],
    },
  },
  blocks: {
    pair: {
      intro:
        'Compare Octave and Fifth with Hear first, then press Start. Each pair plays one note at a time, then together: hum the low note an octave higher and hear whether the second note matches it. Aim for at least 6 of 8 right on the first try.',
      ask: 'Which interval did you hear?',
      answers: { octave: 'Octave', fifth: 'Fifth' },
      right: 'Yes. From {detail}, you heard {answer}.',
      wrong: 'That was {answer} from {detail}. Listen: first {other}, then {answer}.',
    },
    grid: {
      intro:
        'Press Play the pairs. When a fretted note matches the next open string, look at its fret number: every pair uses fret 5 except G to B, which uses fret 4.',
    },
    octaves: {
      intro:
        'A is already selected. Tap the three As at frets 5, 7 and 10 on strings 6, 4 and 2 (or press Play them all), and check A at fret 5 on string 1: two octaves above string 6. Then pick G to see the +2 and +3 lines stay the same.',
    },
    homes: {
      intro:
        'Switch Note names to Show to view and hear the natural notes on string 6, then switch to Hide and find at least 5 in a row on the first try. After each match, play its next two octaves on strings 4 and 2 on your guitar.',
    },
    roots: {
      intro:
        'Move +2 frets from string 6 to string 4, then +3 frets from string 4 to string 2 for the G–B shift.',
      ask: 'Start on {detail}, string 6 fret {start}. Where are the next two octaves?',
      answer:
        '{detail} is on string 6 fret {start}, string 4 fret {middle}, then string 2 fret {high}.',
    },
  },
  check: [
    {
      question: 'Which interval takes A up to the next A?',
      options: ['A fifth', 'An octave', 'A fourth'],
      why: 'After twelve semitones you reach the same note name one octave higher.',
    },
    {
      question: 'Why does the octave shape move three frets from string 4 to string 2?',
      options: [
        'String 2 is thicker than string 4',
        'Each fret adds a whole step',
        'G and B are tuned four semitones apart',
      ],
      why: 'G to B spans one semitone less than the other adjacent pairs. The extra fret makes up the difference.',
    },
    {
      question: 'How far apart are notes at the same fret on strings 6 and 1?',
      options: ['Two octaves', 'One octave', 'A fifth'],
      why: 'The two open E strings are two octaves apart. Fretting both at the same fret preserves that distance.',
    },
  ],
  canDo: [
    'I can distinguish an octave from a fifth by ear from the same low note.',
    'Given a root on string 6, I can play the next octaves on strings 4 and 2 before checking the answer.',
  ],
};
