import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Three beats in a bar',
  summary: 'Meet 3/4 time: hear whether a song counts in 3 or 4, strum a steady waltz rhythm, and find chords for two songs in 3.',
  goal: 'After this session you can hear whether a song counts in 3 or in 4, strum in 3, and find the chords of two songs in 3.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'Beat, bar, beat 1 is stronger.',
    'Chords change on beat 1.',
    'Try I, then V, then IV.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Some songs count in 4 (1 2 3 4), and some count in 3 (1 2 3), like a waltz.',
        'Beat 1 has a higher click than the other beats. Count out loud from each high click to hear whether the next high click arrives after 3 beats or 4.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'The time signature tells you how many beats fit in one bar (the top number) and which note length gets one beat (the bottom 4 means one quarter note, the same beat length in both 4/4 and 3/4).',
        'The difference is where beat 1 returns: 4/4 counts 1 2 3 4, while 3/4 counts 1 2 3 (STRONG–weak–weak).',
        'Because the strong beat returns every 3 beats, trying to count 4 over a 3/4 song makes beat 1 drift onto the wrong beats.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Start with all downstrums in 3/4, then add upstrums on beats 2 and 3. Both loops use open chords you already know in G (G, C and D).',
        'To make 3/4 feel like STRONG–weak–weak on guitar, strum fuller on beat 1 (from the chord’s bass string) and brush lighter across the thinner strings on beats 2 and 3.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'In 3/4 here, each slot is one full bar. Both songs start with a pickup—one or two notes on beat 3 before the first full bar—so the first slot (—) has no chord.',
        'Work in G with I (G), IV (C) and V (D): press Play tune to hear the melody first, fill the slots (try I first, then V, then IV), then press Play to test your chords and Check when ready.',
      ],
    },
  },
  blocks: {
    count: {
      intro: 'Press 3 beats and 4 beats under Hear first to compare them on a G chord, then press Start for eight questions. Tap your foot on every beat, count from each high click, and aim for at least 6 of 8 right on the first try.',
      ask: 'Three or four beats in a bar?',
      answers: {
        three: '3 beats',
        four: '4 beats',
      },
      right: 'Right: {answer} in a bar.',
      wrong: 'That was {answer} in a bar. Listen now to {other} in a bar to compare, or press Play again to re-hear the question.',
    },
    beat: {
      intro: 'This click is in 4/4. Press Start (set Tempo to 90 BPM to match the 3/4 player below), count 1 2 3 4 with the high click on 1, then try counting 1 2 3 over it—hear how your "1" drifts off the high click on the next bar. Press Stop when done.',
    },
    waltz: {
      intro: 'Press Play, wait through the 3-beat count-in (1 2 3), and strum down on every beat over G–G–C–G (I–I–IV–I). Lower Tempo if 90 BPM feels fast, and aim for two clean loops without rushing the change to C.',
    },
    waltz2: {
      intro: 'Now keep your strumming hand swinging down-up and follow the arrows: down on 1 (ghost up on &), then down-up on 2 & and 3 & (D–D U D U). Press Play, wait for the count-in, and play two steady loops of G–D–D–G (I–V–V–I).',
    },
    first: {
      intro: 'Happy Birthday in G (one chord per bar). After two silent beats in the first slot (—), the pickup enters on beat 3 and lands on the first chord. Fill the eight chord slots, press Check, then press Play and strum along on guitar.',
      ask: 'Pick a chord for each slot',
      result: '{right} of {total} slots right.',
      allRight: 'All right: every chord fits.',
    },
    second: {
      intro: 'Amazing Grace (first half) in G. Listen closely to the last two bars: this is only the first half of the verse, so it pauses away from I instead of finishing on I. Once every slot is right, press Play and strum along on guitar.',
      ask: 'Pick a chord for each slot',
      result: '{right} of {total} slots right.',
      allRight: 'All right: every chord fits.',
    },
  },
  check: [
    {
      question: 'What does a 3/4 time signature mean?',
      options: ['Three beats in a bar.', 'Three bars in a song.', 'Playing three chords at once.'],
      why: 'In 3/4, the top number indicates that there are three beats in each bar.',
    },
    {
      question: 'To find the time signature of a song by ear, count from…',
      options: ['each strong beat.', 'the end of the song.', 'the fastest melody note.'],
      why: 'Beat 1 of each bar is the strong beat. Counting beats from one strong beat to the next tells you how many beats are in a bar.',
    },
    {
      question: 'In 3/4 time, chords usually change on…',
      options: ['beat 1.', 'beat 2.', 'beat 3.'],
      why: 'Chords almost always change on the strong beat (beat 1) of the bar.',
    },
  ],
  canDo: [
    'I can hear whether a song counts in 3 or in 4 (at least 6 of 8 right on the first try).',
    'I can strum a steady 3/4 pattern (all downs and D–D U D U) through chord changes in G.',
    'I found the chords of Happy Birthday and Amazing Grace in 3/4 and strummed along.',
  ],
};
