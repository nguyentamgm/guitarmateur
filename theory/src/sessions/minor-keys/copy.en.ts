import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Songs in a minor key',
  summary: 'Hear the difference between major and minor keys, see how relative keys share chords, and play minor-key progressions.',
  goal: 'After this session you can tell a major key from a minor key by ear, play progressions in A minor and E minor, and explain how relative keys share chords.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'A minor chord sounds darker and more reflective than a major chord.',
    'In G major, degree 6 is Em (vi); in C major, degree 6 is Am (vi).',
    'Chords change on beat 1.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'A song can sound bright and open (a major key) or darker and more serious (a minor key), depending on whether its resting chord is major or minor.',
        'Below, the app plays four chords that start and end on that resting chord (on root A, E or D). Listen to the first and last chord to hear the key.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'C major and A minor use the exact same seven notes: A, B, C, D, E, F and G. Because they share every note and chord, A minor is the relative minor of C major (and E minor is the relative minor of G major).',
        'Which chord acts as home changes the mood and the Roman numerals. When C is home (I), the music sounds bright; when A is home (i), Am becomes i, Dm is iv, F is VI and G is VII.',
        'In that shared chord set, chord 5 of A minor is minor (v = Em), which has a gentle pull. To pull strongly back to Am (i), songs often raise note 7 by one semitone—G up to G♯—turning Em (v) into major E (V).',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'First, hear why major V pulls home: on string 3, pluck open G → fret 2 A, then fret 1 G♯ → fret 2 A. Now strum Em → Am, then E → Am, and hear that G♯ on string 3 pull one semitone into A.',
        'Loop 1 stays in A minor with open chords Am (i), Dm (iv) and E (V). Loop 2 plays i–VI–VII–i in E minor (Em–C–D–Em), using open chords you already know—in A minor, VI is F, a barre chord taught in session 14.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Listen first for minor versus major bars: i (home) and iv are minor; V, VI and VII are major. Among the major bars, V pulls sharply back to i, while VI and VII feel warmer and step upward toward i.',
        'Start in A minor and aim for three rounds right in a row, then switch Key to E to try the same numbers in E minor. This is an ear drill, so you only listen.',
      ],
    },
  },
  blocks: {
    mode: {
      intro: 'Press Major and Minor under Hear first to compare both on root A, then press Start for eight questions. Aim for at least 6 of 8 right on the first try.',
      ask: 'Was this progression in a major or minor key?',
      answers: {
        major: 'Major',
        minor: 'Minor',
      },
      right: 'Right: {answer}. The resting chord was {detail}.',
      wrong: 'That was {answer} ({detail}). Listen: first {other} on the same root, then {answer} again.',
    },
    relative: {
      intro: 'Press Play the loop on C major, then switch to A minor and press Play the loop again. Watch the Roman numerals shift over the same seven chords—then try Key G to see G major and E minor.',
    },
    shapes: {
      intro: 'Press Strum on each card to check Am (i), Dm (iv) and E (V)—note the × marks on string 6 of Am and strings 6 and 5 of Dm. Practise switching Am → Dm → E → Am cleanly before starting the loop.',
    },
    loopA: {
      intro: 'Press Play, wait through the four-beat count-in, then strum i–iv–V–i (Am–Dm–E–Am) with D-D-D-DU (lower Tempo if 80 BPM is fast). Aim for two clean passes in a row and hear E pull back to Am.',
    },
    loopB: {
      intro: 'Press Play, wait for the count-in, and strum i–VI–VII–i in E minor (Em–C–D–Em) with D-D-D-DU. Aim for two clean passes in a row and hear C and D step back up to Em.',
    },
    fill: {
      intro: 'Bar 1 is always i. Press Start to hear four bars (lower Tempo if needed), pick a Roman numeral for bars 2, 3 and 4—each chip strums its chord so you can check by ear—then press Check.',
      ask: 'Pick the chord for each bar',
      allRight: 'All four bars right.',
      someWrong: 'Some bars were different. Press Play again to compare, then Next for a new round.',
    },
  },
  check: [
    {
      question: 'C major and A minor are relative keys because they…',
      options: ['share the exact same seven notes.', 'have the same root note.', 'are both major keys.'],
      why: 'A minor uses the same notes as C major, but treats A as home (i) instead of C (I).',
    },
    {
      question: 'In a minor key, why is chord 5 often played as major (V) instead of minor (v)?',
      options: ['It pulls much more strongly back to i.', 'Minor keys cannot use minor chords on other degrees.', 'Because open minor chords are too hard to play.'],
      why: 'Raising degree 7 by one semitone puts the 3rd of V one semitone below the root, creating a strong pull back to i.',
    },
    {
      question: 'In the key of A minor, the three chords i, iv and V are…',
      options: ['Am, Dm, E', 'Am, C, D', 'A, D, E'],
      why: 'Degree 1 is Am (i), degree 4 is Dm (iv), and degree 5 with note 7 raised (G to G♯) is E major (V).',
    },
  ],
  canDo: [
    'I can tell whether a progression is in a major or minor key by ear.',
    'I can play i–iv–V–i cleanly in A minor and i–VI–VII–i cleanly in E minor.',
    'I can explain how a major key and its relative minor share the same chords.',
  ],
};
