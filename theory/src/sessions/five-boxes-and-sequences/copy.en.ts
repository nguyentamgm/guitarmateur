import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Connect the pentatonic boxes',
  summary:
    'Use a shared note to move between boxes 1 and 2, then practise playing the notes in groups.',
  goal: 'Cross from box 1 into box 2 and back in time, and hear how changing the order of the notes changes a run.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: [
    'Box 1 of A minor pentatonic starts at fret 5 on string 6.',
    'A at the same fret on string 1 sounds two octaves higher.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Listen to how the line moves after the first two or three notes. A straight run climbs one scale note after another without dropping back. Groups of three climb three notes, then drop back a note to start the next three. Skip one jumps over the next scale note right away, then steps back to play it.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'Neighbouring boxes share an edge: on every string, the higher note of one box is the lower note of the next. On string 1, fret 5 (A) is in box 1 and fret 10 (D) is in box 2, while fret 8 (C) belongs to both. Shift your hand at fret 8 so you can reach fret 10 smoothly, then shift back through fret 8 to fret 5.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'A sequence repeats a short pattern from each next scale note. In groups of three, play A–C–D, then C–D–E at the same pace: the second group starts one scale note higher, on C. Sing C before playing the second group, then try singing the start of the third group and check it against D at string 5, fret 5.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Count four slow, even beats. On string 1, play A–C–D at frets 5–8–10 on beats 1, 2 and 3, then rest on beat 4. Keeping the same pulse, play D–C–A at frets 10–8–5 on the next three beats and rest on beat 4. Aim for two clean back-and-forth rounds with no pause as your hand shifts at fret 8.',
      ],
    },
  },
  blocks: {
    phrase: {
      intro:
        'Preview Straight run, Groups of three and Skip one under Hear first, then press Start. Hum the first few notes and listen for where the line first jumps or turns back. Aim for at least 6 of 8 right on the first try.',
      ask: 'What pattern did you hear?',
      answers: { straight: 'Straight run', threes: 'Groups of three', skips: 'Skip one' },
      right: 'Yes. {answer} in {detail} minor pentatonic.',
      wrong:
        'That was {answer} in {detail} minor pentatonic. Listen to the same notes again, slower.',
    },
    join: {
      intro:
        'With 1→2 selected, tap frets 5 (1), 8 (♭3, ringed) and 10 (4) on string 1, then back down. Notice the ringed shared note on each of the other five strings, and press Up one, down the next to hear both boxes joined.',
    },
    map: {
      intro:
        'Select boxes 1 to 5 in order and press Play the box to hear each one. Switch Labels to Notes to see each box’s starting note on string 6 (A, C, D, E, G—box 5 wraps down to frets 2–5 below box 1). You only need boxes 1 and 2 for today’s playing.',
    },
    patterns: {
      intro:
        'Keep box 1, Groups of 3 and Up selected, slow Tempo if 60 BPM feels fast, and press Start. Watch the first six notes on the tab, then play them on your guitar: group 1 is string 6 frets 5–8 then string 5 fret 5 (A–C–D), and group 2 is string 6 fret 8 then string 5 frets 5–7 (C–D–E). Once those two groups feel clean on the click, switch to Groups of 4 (A–C–D–E) and Skip one (A–D, C–E).',
    },
    cross: {
      intro:
        'Try the phrase on your guitar first. With 1→2 selected, tap frets 5, 8 and 10 on string 1 in both directions to check your pitches. Once string 1 feels even, try the same three-note crossing on string 2 at frets 5–8–10, shifting at the ringed fret 8 (G).',
    },
  },
  check: [
    {
      question: 'On string 1, which note belongs to both boxes 1 and 2?',
      options: ['A at fret 5', 'C at fret 8', 'D at fret 10'],
      why: 'The same C at fret 8 is in both shapes. Use it when shifting in either direction.',
    },
    {
      question: 'After A–C–D in groups of three, which group comes next?',
      options: ['A–C–D again', 'D–E–G', 'C–D–E'],
      why: 'The next group starts on C, one scale note after A.',
    },
    {
      question: 'How many string–fret positions do two neighbouring pentatonic boxes share?',
      options: ['Six', 'Five', 'Twelve'],
      why: 'Both boxes use the same five note names, and they share six string–fret positions—one on each of the six strings.',
    },
  ],
  canDo: [
    'I can tell by ear whether a pentatonic run goes straight up, in groups of three, or skips a note.',
    'I can play A–C–D from box 1 into box 2, then D–C–A from box 2 back into box 1, keeping the beat through both shifts.',
    'I can play the first two groups of three in box 1 and sing the starting note of the second group.',
  ],
};
