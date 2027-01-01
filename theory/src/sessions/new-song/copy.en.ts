import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Work out a new song',
  summary:
    'Work out the chords of any song using a five-step routine, and test yourself on three tunes.',
  goal: 'After this session you have a five-step routine for finding the chords of a song you have never played, and you have used it on three tunes.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'The root is where the song rests.',
    'I sounds like home, V pulls home, IV moves away, vi is the minor chord.',
    'The Roman numerals stay the same when the key changes.',
  ],
  parts: {
    listen: {
      title: 'The routine',
      body: [
        '1. Find the root. Hum the resting note at the end of a phrase, then match it on string 6 to name the key.',
        '2. Major or minor? Strum the major chord on that root, then the minor one. Keep the one that sounds like home.',
        '3. Count the beats. Tap from each strong beat 1 and check whether each bar holds 3 or 4 beats.',
        '4. Match each change. Mark where the chord changes, then test I, V, IV and vi against the strong-beat melody notes (or an outside chord: ♭VII, iv, III7).',
        '5. Fit the singer. Too high or too low? Keep the Roman numerals and change key, or put a capo on.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'Once you write a song as Roman numerals, you can move it to any key without working it out by ear again.',
        'Below are two tools for step 5: the chord table maps I, V, vi and IV across five keys, and the capo table shows what key open G shapes sound in on frets 1–5.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Warm up by reading I–V–vi–IV from Roman numerals alone, without chord names in the grid. Glance back at the table above if you forget a chord.',
        'Start in G (all open chords), then switch Key to D, A and C. Lower Tempo if the barre chords (Bm in D, F♯m in A, or F at fret 1 in C) slow your changes.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Three 8-bar tunes in 4/4, two slots per bar (beat 1 and beat 3), starting with empty slots. For each tune, press Play tune first, hum the resting note, then fill each slot with I, IV, V or vi.',
        'Press Play to test your chords with the melody before pressing Check. Once all 16 slots are right, switch Key to D or A and press Play again—your Roman numerals stay in place and still fit. After these three, try the five steps on a song you love away from the screen.',
      ],
    },
  },
  blocks: {
    keys: {
      intro:
        'Press Play on any key row to hear I–V–vi–IV in that key, then press Stop or compare another row. Use the capo table underneath to reach keys like A (capo 2) or C (capo 5) with open G shapes.',
      caption:
        'Every row plays the same I–V–vi–IV movement, only shifted in pitch. D, A, C and F each need at least one barre chord—or a capo lets you stay on open G shapes.',
    },
    review: {
      intro:
        'Press Play, wait through the 1 2 3 4 count-in, and strum D-D-D-DU over I–V–vi–IV. Aim for two clean loops in a row in G, then switch Key to D, A and C.',
    },
    one: {
      intro:
        'Tune 1 (8 bars): press Play tune and listen for which two whole bars pull away from I before returning. Fill the slots, test with Play, press Check, then switch Key to D or A.',
      ask: 'Pick a chord for each slot',
      result:
        '{right} of {total} slots right. Click any ✗ slot to try another chord and press Play, or press Show answer.',
      allRight:
        'All 16 slots right: London Bridge uses only I and V. Switch Key to D or A and press Play to hear the same numbers work.',
    },
    two: {
      intro:
        'Tune 2 (8 bars): press Play tune and listen for half-bar changes where the chord shifts on beat 3 (the second slot) at the end of each line. Fill the slots, test with Play, and press Check.',
      ask: 'Pick a chord for each slot',
      result:
        '{right} of {total} slots right. Click any ✗ slot to try another chord and press Play, or press Show answer.',
      allRight:
        'All 16 slots right: Ode to Joy uses I and V, with beat-3 changes in bars 4 and 8.',
    },
    three: {
      intro:
        'Tune 3 (8 bars): press Play tune and listen for how long the tune stays on I, when a third chord enters on the second line, and where one bar splits on beat 3. Fill the slots, test with Play, and press Check.',
      ask: 'Pick a chord for each slot',
      result:
        '{right} of {total} slots right. Click any ✗ slot to try another chord and press Play, or press Show answer.',
      allRight:
        'All 16 slots right: Jingle Bells uses I, IV and V. Switch Key to D or A and press Play to hear the same numbers work.',
    },
  },
  check: [
    {
      question: 'What is the first thing to find in a new song?',
      options: [
        'The fastest strumming pattern',
        'Its root (the note it rests on)',
        'An outside chord like ♭VII',
      ],
      why: 'Humming the resting note at the end of a phrase and matching it on string 6 gives you the root and names the key.',
    },
    {
      question: 'When a chord changes, which chord should you try first?',
      options: ['I', 'vi', '♭VII'],
      why: 'Try I first because it sounds like home; if it clashes, test V, then IV, then vi.',
    },
    {
      question: 'If a song is too high for the singer, you…',
      options: [
        'change the time signature to 3/4.',
        'play only minor chords.',
        'keep the Roman numerals and change key, or use a capo.',
      ],
      why: 'The Roman numerals stay the same in every key: move to a lower root or adjust your capo.',
    },
  ],
  canDo: [
    'I can say the five steps of the routine without looking.',
    'I found all 16 slots of all three tunes and checked them in another key.',
    'I have picked a song of my own and started working out its chords with the five steps.',
  ],
};
