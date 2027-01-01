import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Three notes per string',
  summary:
    'Add a passing note to a familiar lick and carry the full scale across the strings in time.',
  goal: 'Play a lick with one added scale note and cross strings in position 1 without losing the beat.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: [
    'A minor pentatonic gives you A, C, D, E and G.',
    'A passing note connects two notes in a melody.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Tap your foot to the four clicks. Both runs climb the same scale at the same tempo—listen for whether two notes or three notes fit between clicks.',
        'Next, hear how one added note changes a familiar pentatonic phrase: slipping B between A and C pulls the line straight into C.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'A natural minor adds two notes to A minor pentatonic: B (degree 2) and F (degree ♭6). Because a seven-note scale uses every letter A–G once and puts three notes on each string, starting from each degree on string 6 gives seven positions across the neck.',
        'Keep two ideas separate: three notes per string tells your fretting hand where the notes sit on the neck, while a triplet tells both hands when to play—three even notes in one beat.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Before starting the drill, tap your foot at one steady tempo and play the first six notes of G major (frets 3, 5, 7 on string 6, then frets 3, 5, 7 on string 5) two ways: first as even eighth notes (“1 and 2 and 3 and”, crossing to string 5 on the “and” of beat 2), then as triplets (“1 trip-let, 2 trip-let”, crossing right on beat 2). Your fretting fingers stay in the same spots while the string change moves onto the beat.',
        'Then use the key map below to locate position 1 of A natural minor (frets 5–10) and hear A–B–C–E against a low A drone.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Start the A minor backing (Am–G–F–G). On bar 1 (Am), play A–C–E on beats 1, 2 and 3 (string 6 frets 5 and 8, string 5 fret 7) and rest on beat 4. Next time Am returns, slip B (string 6, fret 7) onto the “and” of beat 1 to play A–B–C–E, listening for B pulling into C.',
        'Then add F on bars 3–4 (F → G): play E on beat 3 (string 5, fret 7) and F on beat 4 (string 5, fret 8), then cross cleanly to G (string 4, fret 5) on beat 1 of G. Aim for two clean four-bar loops in a row in A, then switch Key to E (from open string 6) or D (from fret 10 on string 6) to move the same shape.',
      ],
    },
  },
  blocks: {
    pulse: {
      intro:
        'Keep Key on G and press both buttons under Hear first before pressing Start. Beat 1 has an accented click; use Play again anytime, and aim for at least 6 of 8 right on the first try in G before trying A, C, D or All.',
      ask: 'How many even notes fit in each beat?',
      answers: { eighths: 'Two eighth notes', triplets: 'Three triplet notes' },
      right: 'Yes. {detail} major: {answer}.',
      wrong: '{detail} major: {answer}. Compare: {other} first, then {answer} at the same tempo.',
    },
    passing: {
      intro:
        'Lower Tempo to 70–75 BPM if 88 BPM feels fast, then press Play. In bar 1 the app plays A–C–E on beats 1–2–3 (string 6 frets 5 and 8, string 5 fret 7; rest on beat 4); in bar 2 it slips B (string 6, fret 7, marked 2) onto the “and” of beat 1. Copy both bars on your guitar during bars 3–4 when “Your turn to answer” appears, and tap any dot to check a pitch.',
    },
    spelling: {
      intro:
        'Key starts on F (F–G–A–B♭–C–D–E). Switch Degree 4 from B♭ to A♯ to watch letter A fill twice and B go empty. Then pick C to see C–D–E–F–G–A–B—the same seven notes as A natural minor, where B and F join A minor pentatonic.',
    },
    strings: {
      intro:
        'Switch Labels to Notes to see G–A–B on string 6 (frets 3, 5, 7) and C–D–E on string 5 (frets 3, 5, 7), then switch to Fingers to check the three string shapes (+2 +2, +1 +2, +2 +1). Press Play the position or tap the six dots on strings 6 and 5 to hear the string change.',
    },
    tile: {
      intro:
        'Position 1 opens beside position 2 with their 12 shared notes (two on each string) circled. Press Up one, down the next to hear the handover, then click through 2 to 7 until position 7 wraps back to position 1.',
    },
    triplets: {
      intro:
        'Keep Position on 1, Pattern on Straight and Direction on Up (lower Tempo below 60 BPM if needed), then press Start. Follow the tab counts (“1 trip let, 2 trip let”): each click starts a new string, beginning with frets 3–5–7 on string 6 and 3–5–7 on string 5. Play two clean passes in a row—landing every string change on the click—before raising Tempo by 5 BPM.',
    },
    keys: {
      intro:
        'Pick C (fret 8) under Major key, switch Scale to A minor, then pick Position 1 (frets 5–10). C major and A natural minor share the same notes with a different root. Press Root to root over a drone to hear A as the root, then play A–B–C on string 6 (frets 5, 7, 8; marked 1, 2, ♭3) and E on string 5 (fret 7, marked 5) in time.',
    },
    rock: {
      intro:
        'Keep Key on A (lower Tempo to 70–75 BPM if 88 BPM feels fast) and press Play. Watch the position light up each bar’s chord tones: B (string 6, fret 7) lights up as 3 on G, and F (string 5, fret 8) lights up as 1 on F. Tap any dot to check a pitch before playing it.',
    },
  },
  check: [
    {
      question: 'Which note can lead from A into C in A natural minor?',
      options: ['B', 'B♭', 'C♯'],
      why: 'B is degree 2 (fret 7 on string 6) and sits between A and C.',
    },
    {
      question: 'What does a triplet describe?',
      options: [
        'The number of frets in a shape',
        'The number of strings to cross',
        'Three even notes in one beat',
      ],
      why: 'Triplet describes timing. Three notes per string describes the fingering layout.',
    },
    {
      question: 'How many positions come from starting on each degree of the full scale?',
      options: ['Five', 'Seven', 'Twelve'],
      why: 'Each of the seven degrees can start a position on string 6.',
    },
  ],
  canDo: [
    'I can hear whether a scale run fits two eighth notes or three triplet notes into each beat.',
    'I can play three even notes per string in G major position 1 and cross to the next string right on the click.',
    'I can add B (string 6, fret 7) or F (string 5, fret 8) to an A minor pentatonic lick over the rock backing and keep the beat.',
  ],
};
