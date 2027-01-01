import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'The sad chord in a happy key: vi',
  summary: 'Meet the vi chord — a common minor chord in pop progressions — and hear how it softens the progression.',
  goal: 'After this session you can spot the vi chord by ear, play I–V–vi–IV and I–vi–IV–V in G, and know how vi fits into the key.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'I, IV and V are the three major chords of a major key (G, C and D in G).',
    'Major chords sound bright and open; minor chords sound darker and reflective.',
    'Chords change on beat 1.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'A song in a major key does not have to stay bright all the time. Many songs slip in one minor chord to add a touch of sadness or warmth.',
        'Below are four bars in G, with four downstrums per bar. Bar 1 is always G (I), and exactly one of bars 2, 3 or 4 is a minor chord.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'Build a triad on degree 6 of the G major scale (E) and you get E minor: Em. Because it is minor, it is written in lowercase Roman numerals: vi.',
        'Em (E–G–B) shares two notes with G (G–B–D). That is why vi feels almost like home—stable like I, but sadder.',
        'Together with I, IV and V, vi is one of the most common chords in pop songs (a major key also has minor chords on ii and iii—Am and Bm in G).',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'In G, all four chords—G (I), D (V), Em (vi) and C (IV)—are open chords you already know. Check each shape first, then play two classic four-bar progressions using D-D-D-DU.',
        'Both loops stay in G so you can play every chord as an open shape. Other keys need a barre chord for vi (for example Bm in D, taught in session 14); to play these loops in another key today, put a capo on fret 2 and play the same G shapes to sound in A.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Bar 1 is always I, and bars 2, 3 and 4 use I, IV, V or vi. Spot any darker minor bar first—that is vi—then listen for whether the bright bars rest at home (I), move away warmly (IV) or pull back (V).',
        'Start in G and aim for three rounds right in a row. Then switch Key to D to hear the same numbers higher—in D, vi is Bm, and because this is an ear drill you only listen.',
      ],
    },
  },
  blocks: {
    minor: {
      intro: 'Use Hear first to hear the minor chord (Em) in bar 2, 3 or 4, then press Start for eight questions. Count 1 2 3 4 through each bar and aim for at least 6 of 8 right.',
      ask: 'Which bar has the minor chord?',
      answers: {
        '2': 'Bar 2',
        '3': 'Bar 3',
        '4': 'Bar 4',
      },
      right: 'Right: {answer}. The minor chord was {detail}.',
      wrong: 'That was {answer}: {detail}. Listen again—the minor chord is played as one held strum.',
    },
    family: {
      intro: 'Click I (G) and then vi (Em) below to compare their sound and see G and B light up in both chords. Ignore ii, iii and vii° for now.',
    },
    shapes: {
      intro: 'Press Strum on each card to check G (I), D (V), Em (vi) and C (IV). Practise moving smoothly between D, Em and C before starting the loops.',
    },
    loopA: {
      intro: 'Press Play, wait through the four-beat count-in, then strum I–V–vi–IV (G–D–Em–C) with D-D-D-DU (lower Tempo if 80 BPM is fast). Aim for two clean passes in a row, hearing Em soften the move between D and C.',
    },
    loopB: {
      intro: 'Now try I–vi–IV–V (G–Em–C–D), where Em follows G right away. Press Play, wait for the count-in, and aim for two clean passes in a row.',
    },
    fill: {
      intro: 'Press Start to hear four bars (lower Tempo if needed). Pick a Roman numeral for bars 2, 3 and 4—each chip strums its chord so you can check by ear—then press Check.',
      ask: 'Pick the chord for each bar',
      allRight: 'All four bars right.',
      someWrong: 'Some bars were different. Press Play again to compare, then Next for a new round.',
    },
  },
  check: [
    {
      question: 'In a major key, why is the six chord written in lowercase as vi?',
      options: ['Because it is a minor chord.', 'Because it has six notes.', 'Because it is played softer.'],
      why: 'Roman numerals use lowercase (like vi) for minor chords and uppercase (like I, IV, V) for major chords.',
    },
    {
      question: 'In the key of G, the vi chord is…',
      options: ['Em', 'Am', 'Bm'],
      why: 'Counting six degrees up the G major scale (G, A, B, C, D, E) gives E: the vi chord is Em.',
    },
    {
      question: 'The four-chord progression I–V–vi–IV is famous because vi…',
      options: ['adds a touch of sadness to a major key.', 'changes the key permanently to minor.', 'must always be played as a barre chord.'],
      why: 'The vi chord provides an emotional, reflective contrast before IV and V lift the music back home.',
    },
  ],
  canDo: [
    'I can spot the vi chord by ear among I, IV and V.',
    'I can play I–V–vi–IV and I–vi–IV–V cleanly in the key of G.',
    'I know that in the key of G, vi is Em.',
  ],
};
