import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Shuffle and the 12-bar blues',
  summary: 'Hear the long–short shuffle and count your way through a blues chorus in A.',
  goal: 'Keep a steady shuffle pulse and predict the chord changes in a 12-bar blues.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: ['A bar of 4/4 has four beats.', 'In A, the chords on I, IV and V start on A, D and E.'],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Tap four even beats as you listen. Both feels play two notes per beat: listen for whether the second note lands halfway to the next beat or arrives later.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'Split each beat into three equal parts and count “1 trip-let, 2 trip-let”. That gives you a triplet. For a shuffle, pick on the number and on “let” so the second note lands two thirds of the way through the beat, while your foot keeps tapping the numbers.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Start in A and lower the tempo if 84 BPM feels fast. Count three lines of four bars (1–4, 5–8, 9–12). Strum once on beat 1 of each bar, then use beats 2–4 to count and prepare the next shape: say “D7 next” on beat 4 of bar 4, “E7 next” before bar 9, and “D7 next” before bar 10.',
        'Aim for two clean 12-bar choruses in A without missing beat 1 of any change. On the next pass, try strumming on all four beats or switch to E, G or D.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Count all 12 bars by ear and match the missing chords at bars 5, 9 and 10 on your guitar (A7, D7 or E7) before picking the Roman numerals and pressing Check.',
        'Once you get all three right, return to the 12-bar diagram in Understand. Switch Quick change on (D7 in bar 2), then Turnaround on (E7 in bar 12), and play one chorus with each to hear how the pull back to bar 1 changes.',
      ],
    },
  },
  blocks: {
    feel: {
      intro:
        'Try Straight and Shuffle under Hear first, then press Start. The click stays on the beat while the riff alternates two notes; aim for at least 6 of 8 right on the first try.',
      ask: 'Are the eighth notes straight or shuffled?',
      answers: { straight: 'Straight', shuffle: 'Shuffle' },
      right: 'Yes. You heard {answer}.',
      wrong: 'That was {answer}. First hear {other}, then {answer} again.',
    },
    shuffle: {
      intro:
        'Press Play, then switch between Shuffle and Straight. Watch the second note move on the grid while the numbered beats stay in place. Try both feels on the open A string (string 5).',
    },
    form: {
      intro:
        'Keep the key on A with both switches off for the standard form: four bars of A7 (I7), two of D7 (IV7), two of A7, then E7 (V7), D7 and two of A7. Even with a dominant 7th build, A7 sounds settled as home here. Quick change puts D7 in bar 2; Turnaround puts E7 in bar 12.',
    },
    open: {
      intro:
        'A dominant 7th chord adds ♭7 to a major triad. Check A7, D7 and E7 for A blues (plus G7, C7 and B7 for the other keys in Play). Press Together to strum, then press Compare with A (or D / E) to toggle the triad and hear what the ♭7 adds.',
    },
    backing: {
      intro:
        'Press Play and watch the lit bar to check your count. Get steady in A before trying E, G or D.',
    },
    chorus: {
      intro:
        'Press Start. All 12 bars play once before the choices for bars 5, 9 and 10 appear. Lower the tempo or press Play again if needed, and tap any numeral to hear its chord before pressing Check.',
      ask: 'Which chord goes in each blank bar?',
      allRight:
        'You found all three changes. Play the chorus again and name each change one beat early.',
      someWrong:
        'The grid now shows the full form. Press Play again and listen to where your choices differed.',
    },
  },
  check: [
    {
      question: 'Where does the second eighth note land in a triplet shuffle?',
      options: [
        'Halfway through the beat',
        'Two thirds of the way through the beat',
        'On the next beat',
      ],
      why: 'A shuffle picks on the first and third parts of the triplet.',
    },
    {
      question: 'Which chords start bars 5 and 9 in the standard blues in A?',
      options: ['D7 then E7', 'E7 then D7', 'A7 then D7'],
      why: 'Bar 5 moves to IV7 (D7). Bar 9 moves to V7 (E7).',
    },
    {
      question: 'Which degree does a dominant 7th chord add to a major triad?',
      options: ['3', '7', '♭7'],
      why: 'The dominant 7th formula is 1, 3, 5 and ♭7.',
    },
  ],
  canDo: [
    'I can tell straight eighth notes from a shuffle by ear.',
    'I can play shuffled eighth notes while tapping four steady beats.',
    'I can count the full 12 bars in A and play D7, E7 and D7 on beat 1 of bars 5, 9 and 10.',
  ],
};
