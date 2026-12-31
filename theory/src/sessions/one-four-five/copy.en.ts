import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'I, IV or V?',
  summary: 'Tell IV from V by ear, hear how V pulls back to I, and write a four-bar progression by ear.',
  goal: 'After this session you can hear whether a chord is I, IV or V, and write down a four-bar progression by ear.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'I, IV, V are the chords on degrees 1, 4, 5 (G, C, D in G).',
    'The I chord is where the music rests (session 3’s “finished”).',
    'Chords change on beat 1.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Each chord in a key has a job. V leans hard back towards I, like a full stop; IV moves away warmly and settles back more gently, like an “Amen” ending.',
        'One ear trick: I and IV share the key’s root (in G, both G and C contain G), while V leaves it out and holds the note a semitone below it, pulling back home.',
        'To hear this in any key, hum the lowest note of the first chord (I) and hold it through the middle chord: if it blends in smoothly, that is IV; if it clashes and pulls towards the last chord, that is V. Set Strum speed to Slow if you want to hear the strings one by one, and do not guess by higher or lower pitch — different keys use different shapes.',
        'Start in G: compare IV and V with Hear first, then press Start for eight questions. Once you get at least 6 of 8 right in G, switch to D, A, C or All.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'I is home, V pulls home, and IV goes away.',
        'Tell the key’s root apart from each chord’s root: in G–C–D–G, each chord has its own root (G, C, D), while G stays the root of the whole key.',
        'Because numbers describe these jobs, the same numbers work in every key.',
        'Learn a progression as numbers and you can move it to any key: the numbers stay.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Here are two loops to play after a one-bar count-in. In the first loop (I–IV–I–V), bar 4 (V) pulls you back to bar 1.',
        'In the second loop (I–V–IV–I), IV comes after V and the pull is softer. Pluck open string 3 for G and hum it steadily across G–D–C–G to hear G stay home while each chord’s root changes.',
        'Strum with D-D-D-DU at 80 BPM, say the numbers aloud, then switch to D or A to feel the same numbers in a new key.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Four bars, and the first bar is always I.',
        'Listen to the progression, slow the tempo down if you need to, pick a number for each bar, press a chip to check its sound, then check.',
        'Aim for three rounds right in a row, then try keys D and A.',
      ],
    },
  },
  blocks: {
    which: {
      intro: 'Start in G and compare IV and V with Hear first, then press Start. Listen to three chords: I, the mystery chord, then I. Use Hear root whenever you want to lock onto the root again.',
      ask: 'Was the middle chord IV or V?',
      answers: {
        IV: 'IV',
        V: 'V',
      },
      right: 'Right: {answer}. The chords were {detail}.',
      wrong: 'That was {answer}: {detail}. Listen: first {other}, then {answer}.',
    },
    numbers: {
      intro: 'Pick I–IV–V–I, I–IV–I–V or I–V–IV–I and switch keys: the chord names change, but the numbers stay the same.',
    },
    a: {
      intro: 'Bar 4 (V) pulls you back to bar 1 (I). Play along with D-D-D-DU at 80 BPM in G, then try D or A.',
    },
    b: {
      intro: 'Here IV follows V and the pull is softer. Say the numbers aloud, or hum open string 3 (G) across the loop.',
    },
    fill: {
      intro: 'Four bars, the first is always I. Listen, slow the tempo if needed, pick a number for each bar, then check. Aim for three in a row.',
      ask: 'Pick the chord for each bar',
      allRight: 'All four bars right.',
      someWrong: 'Some bars were different. Press Play again to compare.',
    },
  },
  check: [
    {
      question: 'Which chord pulls hardest back to I?',
      options: ['V', 'IV', 'ii'],
      why: 'The V chord creates the strongest pull home to I: in G, D pulls directly back to G.',
    },
    {
      question: 'A progression ends on V: it sounds…',
      options: ['finished.', 'not finished.', 'out of tune.'],
      why: 'Because V pulls strongly to I, ending on V leaves the music hanging and wanting to resolve.',
    },
    {
      question: 'I–IV–V in the key of D is…',
      options: ['D, G, A', 'D, E, A', 'G, C, D'],
      why: 'In the key of D major, degree 1 is D (I), degree 4 is G (IV), and degree 5 is A (V).',
    },
  ],
  canDo: [
    'I can hear IV from V after the I chord.',
    'I can fill in a four-bar progression of I, IV, V by ear.',
    'I can play I–IV–I–V and I–V–IV–I in G, D and A.',
  ],
};
