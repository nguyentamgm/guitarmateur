import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'The 7th chord pulls home',
  summary: 'Meet dominant 7th chords: add a ♭7 to create tension that pulls powerfully back to the I chord.',
  goal: 'After this session you can hear a 7th chord, play D7, A7 and E7, and use V7 to lead back to I.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'The V chord pulls back to I.',
    'A chord has three chord tones: 1, 3, 5.',
    'Changing key keeps the numbers.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Major chords sound plain and settled.',
        'A 7th chord sounds restless, a little rough, and wants to move.',
        'Listen to one chord strummed: can you tell whether it is plain or with a 7th?',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'Add one more note to a major chord—the note a whole step below its root (written ♭7)—and you get a dominant 7 chord (1, 3, 5, ♭7). The “7” names the chord’s build: for example, G7 is G–B–D plus F, while D7 is D–F♯–A plus C.',
        'The Roman numeral V names the chord’s job in the key: G7 is V7 in the key of C (where F drops a semitone to E in C), while D7 is V7 in the key of G (where C drops a semitone to B in G).',
        'Try G → G7 → C on your own guitar to hear F → E. Then in the G-key player below, listen to D7 → G: C (the ♭7 of D7) leans down one semitone into B (the 3 of G).',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Compare three pairs of chords, each a V and its V7: D and D7 in G, A and A7 in D, E and E7 in A. In each pair, only one finger changes.',
        'Then strum I–IV–V7–I starting in G (G–C–D7–G), listening for C (♭7 of D7) falling to B (3 of G), and try D and A with the key chips.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Play Twinkle Twinkle Little Star again, this time with V7 on offer.',
        'Use V7 where the tune is about to come home to I.',
        'Both V and V7 are accepted, but hear how V7 adds extra pull.',
      ],
    },
  },
  blocks: {
    plain: {
      intro: 'A 7th chord sounds restless and wants to move, while a plain major chord sounds calm.',
      ask: 'Plain, or with a 7th?',
      answers: {
        plain: 'Plain',
        seventh: 'With a 7th',
      },
      right: 'Right: {answer}. The chord was {detail}.',
      wrong: 'That was {answer}: {detail}. Hear the other chord, then this one again.',
    },
    sevenths: {
      intro: 'Add the note a whole step below the root (♭7) to a major triad to build a dominant 7th chord.',
    },
    pull: {
      intro: 'Focus on the first part: see how the ♭7 of V7 leans into the 3 of I (V7 → I). The ii–V–I progression is for later.',
    },
    inG: {
      intro: 'In the key of G: V is D and V7 is D7. Notice how only one finger changes to add C (the ♭7 of D7).',
    },
    inD: {
      intro: 'In the key of D: V is A and V7 is A7. Lift one finger to add the ♭7 note.',
    },
    inA: {
      intro: 'In the key of A: V is E and V7 is E7. Again, only one finger changes.',
    },
    loop: {
      intro: 'Strum I–IV–V7–I at 85 BPM, starting in G (D7 → G: hear C drop a semitone to B). Then try D and A with the key chips.',
    },
    with7: {
      intro: 'The tune again, with V7 on offer: use it where the tune is about to come home.',
      ask: 'Pick a chord for each slot',
      result: '{right} of {total} slots right.',
      allRight: 'All right: you used V7 to lead home!',
    },
  },
  check: [
    {
      question: 'The extra note added to a major chord to make a 7th chord is…',
      options: ['♭7', '7', '6'],
      why: 'A dominant 7th chord adds the ♭7, a whole step below the root, to a major triad (1, 3, 5, ♭7).',
    },
    {
      question: 'In the key of G, the V7 chord is…',
      options: ['D7', 'G7', 'C7'],
      why: 'The V chord in G major is D, so the V7 chord is D7.',
    },
    {
      question: 'A V7 chord creates tension that most wants to move to…',
      options: ['I', 'IV', 'vi'],
      why: 'The ♭7 of the V7 chord leans directly into the 3 of the I chord, pulling strongly home to I.',
    },
  ],
  canDo: [
    'I can hear the difference between a plain major chord and a 7th chord.',
    'I can play D7, A7 and E7.',
    'I can play I–IV–V7–I in three keys (G, D, A).',
  ],
};
