import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Beat and bar',
  summary: 'Count 1 2 3 4, strum on every beat, and change between Em and Am on beat 1.',
  goal: 'After this session you can count 1 2 3 4, strum on every beat, and change between Em and Am exactly on beat 1.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'A chord is several notes played together: major sounds bright and minor dark.',
    'You can play Em with middle and ring fingers on fret 2 of strings 5 and 4, strumming all six strings.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Music has a steady pulse you can tap your foot to.',
        'You will hear four clicks and four guitar strums: listen for whether each strum lands right on the click or halfway between clicks.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'The pulse is the beat. Beats come in groups, usually of four: one group is a bar.',
        'Count "1 2 3 4"; beat 1 is a little stronger. Tempo is how fast the beats go, measured in BPM (beats per minute): one click per beat, so 60 BPM is one beat per second.',
        'Chords almost always change on beat 1.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Am is a new chord: move your Em fingers (middle and ring) one string thinner to string 4 fret 2 and string 3 fret 2, and add your index finger on string 2 fret 1. The × on string 6 means skip it — strum down from open string 5 across strings 5 to 1.',
        'Strum down once on every beat: two bars of Em (all six strings), then two bars of Am (from string 5). Right after you strum beat 4, move your fingers so the next chord lands on beat 1.',
        'If a change lands late, lower Tempo (even to 50 BPM) until you can play two full loops cleanly before speeding back up.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Now change every bar: Em, Am, Em, Am. Aim for two full loops in a row (eight bars) at 80 BPM with every chord landing on beat 1.',
        'If 80 BPM feels rushed, lower Tempo to 60–70 BPM first; steady matters more than fast.',
      ],
    },
  },
  blocks: {
    onBeat: {
      intro: 'Compare On the click and Between the clicks with Hear first, then press Start for eight questions. Aim for at least 6 of 8 right on the first try. If you miss one, use Compare to hear both again.',
      ask: 'Is the guitar on the click or between the clicks?',
      answers: { on: 'On the click', off: 'Between the clicks' },
      right: 'Right: {answer}.',
      wrong: 'That was {answer}. Listen: first {other}, then {answer}.',
    },
    beat: {
      intro: 'Press Start, tap your foot on every click, and say "1" on the higher click. Lower Tempo if you want it slower.',
    },
    counting: {
      intro: 'Press Start and count 1 2 3 4 out loud with the cursor (leave Count on Beats for now). Switch Sound to Click only to count without the guide note.',
    },
    shapes: {
      intro: 'Press Strum on Em and Am to hear each chord, then pluck strings 6 to 1 on Em and strings 5 to 1 on Am so every string rings cleanly (ignore the small marks beside the names and inside the dots for now).',
    },
    slow: {
      intro: 'Press Play, count the 1 2 3 4 count-in, then strum down on every beat at 60 BPM: two bars of Em, then two bars of Am. Aim for two clean loops in a row.',
    },
    changes: {
      intro: 'Press Play, count the 1 2 3 4 count-in, then strum down on every beat and switch between Em and Am on beat 1 of every bar.',
    },
  },
  check: [
    {
      question: 'How many beats are in each bar of this session?',
      options: ['3', '4', '6'],
      why: 'The bars in this session have 4 beats each: count 1 2 3 4.',
    },
    {
      question: 'When do chords almost always change?',
      options: ['On beat 1.', 'On beat 4.', 'Between beats.'],
      why: 'Chords almost always change on beat 1, the first beat of a new bar.',
    },
    {
      question: 'What should you do if your chord change is late?',
      options: ['Skip the chord and wait.', 'Strum faster on the next beat.', 'Slow the tempo down and keep the beat steady.'],
      why: 'Lowering the tempo gives your fingers time to land cleanly on beat 1 while keeping the beat steady.',
    },
  ],
  canDo: [
    'I can count 1 2 3 4 with the click.',
    'I can strum Em and Am cleanly on every beat (skipping string 6 on Am).',
    'I can change between Em and Am on beat 1 for two full loops without stopping.',
  ],
};
