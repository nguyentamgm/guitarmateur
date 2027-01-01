import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Chords from outside the key',
  summary: 'Spot chords from outside the key: hear ♭VII, iv and III7, and play their loops.',
  goal: 'After this session you can hear when a chord steps outside the key, name ♭VII, iv and III7 in G, and play their loops.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'In G major, the main chords of the key are G (I), C (IV), D (V) and Em (vi).',
    'V7 pulls strongly to I; lowercase Roman numerals mark minor chords.',
    'An E-shape barre on fret 1 plays F; an Am-shape barre on string 5 plays minor chords (fret 3 is Cm).',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Most songs stay inside the chords of one key, but one unexpected chord can lift or darken a whole phrase.',
        'Each question plays four bars in a major key, with four downstrums per bar. Bar 1 is always I, and exactly one of bars 2, 3 or 4 is a chord from outside the key.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'Three outside chords cover most surprises in major-key songs, shown here in G:',
        '1. Borrowed from the minor key on the same root (G minor): ♭VII is a major chord one whole step (two frets) below I (F in G), giving a rock push; iv is the IV chord turned minor (Cm in G), giving a wistful drop right after IV.',
        '2. Aiming temporarily at vi (also written V/vi): III7 is a dominant 7th chord on degree 3 (B7 in G). It pulls into Em (vi) like V7 pulls to I, as D♯ on string 4 fret 1 rises one fret to E on string 4 fret 2.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Practise each outside chord in its own four-bar loop in G with pattern D-D-D-DU. Press Play, wait through the 1 2 3 4 count-in, and lower Tempo if you need more time for the barre changes.',
        'Aim for two clean loops in a row on each exercise without losing beat 1.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Bar 1 is always I; bars 2, 3 and 4 can use chords from the key (I, IV, V, vi) or any of the three outside chords (♭VII, iv, III7).',
        'Listen first for any bar that breaks out of the key, then test ♭VII (rock lift), iv (minor drop after IV) or III7 (pull into vi). Aim for two rounds right in a row in G, then switch Key to D.',
      ],
    },
  },
  blocks: {
    odd: {
      intro:
        'Start in key G. Press Bar 2, Bar 3 and Bar 4 under Hear first to hear an outside chord in each bar, then press Start and aim for at least 6 of 8 right on the first try. Switch Key to D, A, C or All when ready.',
      ask: 'Which bar has the chord from outside the key?',
      answers: {
        '2': 'Bar 2',
        '3': 'Bar 3',
        '4': 'Bar 4',
      },
      right: 'Right: {answer}. The outside chord was {detail}.',
      wrong:
        'That was {answer}: {detail}. Listen: first the four bars with {detail}, then with {diatonic} from the key.',
    },
    guests: {
      intro:
        'Press Strum on each pair to hear the contrast: D (V) then F (♭VII), C (IV) then Cm (iv), and B7 (III7) resolving into Em (vi). Note the shapes: F is an E-shape barre at fret 1, Cm is an Am-shape barre at fret 3, and B7 is an open chord (skip string 6).',
    },
    flat7: {
      intro:
        'I–♭VII–IV–I (G–F–C–G). Grab F as an E-shape barre on fret 1, then drop back to open C and G, and hear the rock push as F enters on bar 2.',
    },
    minor4: {
      intro:
        'I–IV–iv–I (G–C–Cm–G). Move from open C to the Am-shape barre on fret 3 for Cm (mute string 6), and listen for the chord softening from major to minor between bars 2 and 3.',
    },
    three7: {
      intro:
        'I–III7–vi–IV (G–B7–Em–C). All four are open chords: keep your middle finger on string 5 fret 2 as B7 moves to Em (string 4 fret 1 up to fret 2), and hear B7 pull into bar 3.',
    },
    fill: {
      intro:
        'Press Start to hear all four bars (lower Tempo if needed). Tap a Roman numeral for bars 2, 3 and 4—each button strums that chord so you can match by ear—then press Check.',
      ask: 'Pick a Roman numeral for each bar',
      allRight: 'All four bars right. Press Next for another round, or switch Key to D.',
      someWrong:
        'Some bars missed. Press Play again to hear the answer shown above, then Next for a new round.',
    },
  },
  check: [
    {
      question: 'In the key of G major, what is the ♭VII chord?',
      options: ['F♯', 'F', 'Em'],
      why: 'A whole step below G is F, so ♭VII in G major is F major.',
    },
    {
      question: 'How does the iv chord differ from IV?',
      options: [
        'It is minor instead of major.',
        'It has an added 7th.',
        'It is played one fret higher.',
      ],
      why: 'iv takes the key’s major IV chord and turns it into a minor chord.',
    },
    {
      question: 'Which chord does III7 naturally lead to?',
      options: ['I', 'IV', 'vi'],
      why: 'III7 is a dominant 7th chord that acts like V7 aimed at vi—in G, B7 pulls into Em as D♯ rises a semitone to E.',
    },
  ],
  canDo: [
    'Hear which bar holds a chord from outside the key.',
    'Play all three four-bar loops cleanly in time in G.',
    'Name ♭VII, iv and III7 in G.',
  ],
};
