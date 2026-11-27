import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Chords from outside the key',
  summary: 'Spot chords from outside the key: hear borrowed chords (♭VII, iv) and V/vi (III7), and play their loops.',
  goal: 'After this session you can hear when a song uses a chord from outside its key, and name the three most common ones.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'A key has its own chords (I, IV, V major; vi minor).',
    'V7 pulls to I.',
    'Lower case = minor.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Most songs stick to the chords of the key, but surprises happen.',
        'Listen to four bars in a major key.',
        'Decide which bar has the chord that does not belong.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'Songs bring in outside chords in two main ways, shown here in the key of G:',
        '1. Borrowed from the parallel minor (G minor): ♭VII (F) and iv (Cm) add rock grit or a wistful colour (in C major, those same borrowed chords are B♭ and Fm).',
        '2. Pointing temporarily to vi (written V/vi): III7 (B7) → vi (Em) acts as a V7 chord aiming at Em, with D♯ rising half a step to E (in C major, that is E7 → Am, with G♯ → A).',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'One loop per guest chord in the key of G.',
        'Strum with pattern D-D-D-DU and feel how each guest creates its own mood.',
        'Notice how iv often follows IV, and III7 resolves into vi.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Four bars; one may be a guest chord.',
        'If a bar sounds not from here, try the three guests.',
        'Fill in the Roman numerals for each bar.',
      ],
    },
  },
  blocks: {
    odd: {
      intro: 'Which bar has the chord that does not belong?',
      ask: 'Which bar has the chord that does not belong?',
      answers: {
        '2': 'Bar 2',
        '3': 'Bar 3',
        '4': 'Bar 4',
      },
      right: 'Right: bar {answer}. The guest chord was {detail}.',
      wrong: 'That was bar {answer}: {detail}. Hear the progression again, then with the key’s own chord.',
    },
    guests: {
      intro: 'Three guests cover most cases, shown next to the chord they replace: V next to ♭VII, IV next to iv, vi next to III7.',
    },
    flat7: {
      intro: '♭VII: a major chord one whole step below I: in G, F. Sounds like rock.',
    },
    minor4: {
      intro: 'iv: the IV chord made minor: Cm. Sounds wistful, often right after IV.',
    },
    three7: {
      intro: 'III7 (V/vi) in G: B7 pulls into Em (vi) as D♯ rises a semitone to E.',
    },
    fill: {
      intro: 'Four bars in G (or switch to D with the key chip); one may be an outside chord. Try ♭VII, iv, or III7.',
      ask: 'Pick a Roman numeral for each bar',
      allRight: 'All right: every chord fits!',
      someWrong: 'Check each bar that sounds outside the key.',
    },
  },
  check: [
    {
      question: 'In the key of G major, what is the ♭VII chord?',
      options: ['F', 'F♯', 'Em'],
      why: 'A whole step below G is F, so ♭VII in G major is F major.',
    },
    {
      question: 'How does the iv chord differ from IV?',
      options: ['It is minor instead of major.', 'It has an added 7th.', 'It is played one fret higher.'],
      why: 'iv takes the key’s major IV chord and turns it into a minor triad.',
    },
    {
      question: 'Which chord does III7 naturally lead to?',
      options: ['vi', 'I', 'IV'],
      why: 'III7 is a 7th chord that pulls a fourth up into vi, just like V7 pulls to I.',
    },
  ],
  canDo: [
    'Hear which bar is the outside chord.',
    'Play the three loops.',
    'Name ♭VII, iv and III7 in G.',
  ],
};
