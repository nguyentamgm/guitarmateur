import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'First blues licks',
  summary: 'Turn three familiar notes into a call and shape a reply over the shuffle.',
  goal: 'Vary the rhythm of a short lick, answer it in time, and change the landing note on the next pass.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: [
    'In box 1, A and C are at frets 5 and 8 on string 6. D is at fret 5 on string 5.',
    'This 12-bar shuffle has four steady beats per bar. Listen for the offbeat between taps.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Count 1–2–3–4 and play A–C–D on beats 1, 2 and 3, then rest on beat 4. In the next bar, answer with D–C–A and hold A for two beats. Sing D at the end of the call, then sing A at the end of the answer. Which one feels settled?',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'A call gives your ear a short idea to remember. You can answer it with the same notes in a new order and land on the root to give it a sense of arrival. Count through the rests so both phrases have room to be heard.',
        'Where a note starts and how long it rings matter as much as which notes you pick. Below, hear how a rest shapes one bar, then hear a two-bar blues lick that leaves two open bars for an answer.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Keep the same three notes — A (string 6, fret 5), C (fret 8), D (string 5, fret 5) — and try three rhythms. First (bar 1): play A–C–D on beats 1, 2 and 3, then rest on beat 4. Second (bar 2): shift every note to the offbeat — wait on beat 1, then play A, C and D on the “and” of beats 1, 2 and 3.',
        'Third (bars 3–4): pick A on beat 1, C on beat 2, rest on beat 3, and pick D on beat 4. Try two endings while counting the same “1 2 3 4”: (a) let D ring across the bar line through beat 1 of bar 4 and mute it on beat 2, then (b) stop D cleanly right at the bar line. Listen for the difference on beat 1 when your pick does not strike again.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Count the 12-bar form aloud: listen through bars 1–2, then answer on guitar in bars 3–4. Use the same box 1 notes on strings 5 and 6: pick D (string 5, fret 5) on beat 1 and C (string 6, fret 8) on beat 2 of bar 3, rest on beats 3 and 4, then land on A (string 6, fret 5) on beat 1 of bar 4 and hold it for two beats. Leave beats 3 and 4 silent so the next call enters cleanly at bar 5.',
        'Keep the exchange going: listen in bars 5–6 and 9–10, answer in bars 7–8 and 11–12. On the second 12-bar chorus, keep D and C and change your landing note to E (string 5, fret 7). You are ready when you can finish both choruses without stepping on the next call.',
      ],
    },
  },
  blocks: {
    ending: {
      intro:
        'Use Hear first to compare both endings on A–C–D, then press Start for 8 questions. Listen for the rest on beat 4, then whether the second phrase walks back down to hold the root or repeats the call. Aim for 6 or more right on the first try.',
      ask: 'Did the second phrase answer the call or repeat it?',
      answers: { response: 'Answer to the root', repeat: 'Repeat' },
      right: 'Yes: {answer} ({detail} minor pentatonic).',
      wrong:
        'That was {answer} ({detail} minor pentatonic). Listen again to both bars: a repeat ends on the same higher note, while an answer walks back down and holds the root.',
    },
    lengths: {
      intro:
        'Quarter is already selected. Click the fourth block to turn beat 4 into a rest, then press Start and keep tapping your foot through the empty beat.',
    },
    legato: {
      intro:
        'Select The lick, then press Lick over the 12-bar. Listen to the bend at the start (7b9 on string 3) and the slide into the held root A (/7~ on string 4). Count the two open bars after each lick (bars 3–4, 7–8 and 11–12) — that is where an answer fits.',
    },
    rhythms: {
      intro:
        'Press Hear the three rhythms to hear all three versions straight against a click (click any tab number to check its pitch). Bar 4 has no new number because D from beat 4 of bar 3 rings through beat 1 of bar 4 — keep tapping your foot through it.',
      label: 'Three rhythms for A–C–D',
      play: 'Hear the three rhythms',
    },
    backing: {
      intro:
        'Press Play on the A shuffle backing (drag Tempo slower if 84 BPM feels rushed) and try each of the three rhythms in turn. Over the shuffle, each “and” falls on the late, long–short offbeat. Once each version feels steady in A, try another key chip (E, G or D) using the highlighted box 1.',
    },
    exchange: {
      intro:
        'Press Play (slow Tempo down if needed) and watch the cue below the bars switch from Listen to the call to Your turn to answer. The call opens with A–C–D (hammer-on into D), passes through E♭ to E, and bends D up to E in the second bar.',
    },
  },
  check: [
    {
      question: 'Which ending brings the short A–C–D call back to its root?',
      options: ['End on D', 'End on E', 'End on A'],
      why: 'A is the root. Ending on A gives the answer a sense of arrival.',
    },
    {
      question: 'What do you do when your D carries from beat 4 through beat 1 of the next bar?',
      options: [
        'Let the same note ring while you count the new beat',
        'Pick D again on beat 1',
        'Stop D at the bar line',
      ],
      why: 'One pick can cover both beats. Keep counting while the note rings across the bar line.',
    },
    {
      question: 'The first call plays in bars 1–2. When do you answer?',
      options: ['Bars 2–3', 'Bars 3–4', 'Bars 5–6'],
      why: 'The two bars after the call are yours. The next call starts in bar 5.',
    },
  ],
  canDo: [
    'I can start A–C–D on the beat or on an offbeat, and hold D across a bar line.',
    'I can enter in the two bars after the call, leave room for the next call, and change my landing note on a repeat.',
  ],
};
