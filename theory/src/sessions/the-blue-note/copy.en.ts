import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'The blue note',
  summary: 'Hear the ♭5 between two familiar notes and use it in a short lick over the blues.',
  goal: 'Hear the extra note in the minor blues scale and use it to lead into a landing note.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: [
    'A minor pentatonic has A, C, D, E and G.',
    'In the 12-bar blues in A, the first chord is A7.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'On string 5, play D–E at frets 5 and 7. Then play D–E♭–E at frets 5, 6 and 7, keeping an even pulse. Listen for the extra note squeezed between D and E, and hear the tension release when you land on E.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'Add ♭5 to minor pentatonic and you get the minor blues scale (1 ♭3 4 ♭5 5 ♭7). In A, ♭5 is E♭, sitting between D (4) and E (5). Treat it as a passing note: move through it into E or D instead of stopping on it.',
        'You heard a second kind of blues tension in session 18 when C (♭3) rubbed against C♯ (the major 3rd in A7). Strum an open A7, then pick C at fret 3 on string 5 while the upper strings ring. That clash comes from two notes sounding together, while E♭ pulls towards E even when you play alone.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Keep your hand in box 1 of A minor blues: on string 5, put your index finger on D (fret 5), middle finger on E♭ (fret 6) and ring finger on E (fret 7). In bar 1 (A7), play D on beat 1 and land on E on beat 2, letting E ring through beats 2–4. In bar 2 (A7), play D–E♭–E so E♭ passes briefly into E, and let E ring.',
        'Repeat that two-bar pair over bars 3–4, or rest and count along until A7 returns. Aim for two clean passes in time with E♭ brief and E landing steadily, then try coming down (E–E♭–D into C or A) or switching to G or E.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Listen to the four-note model lick (A–D–E♭–E) and sing the landing note, E. Play it on your guitar—string 6 fret 5, then frets 5, 6 and 7 on string 5—holding E at the end and noticing how fret 6 (E♭) creates the brief tension right before E.',
        'After you check the model lick on the diagram, continue through three more four-note phrases in box 1 by ear. Find each phrase on your guitar first before tapping the dots.',
      ],
    },
  },
  blocks: {
    phrase: {
      intro:
        'Preview With ♭5 and Plain pentatonic under Hear first, then press Start. Listen for three notes in a row a half step apart—the middle one is ♭5, heard going up or coming down. Aim for at least 6 of 8 right on the first try.',
      ask: 'Did the phrase pass through ♭5?',
      answers: { withBlue: 'With ♭5', plain: 'Plain pentatonic' },
      right: 'Yes. {answer} in {detail}.',
      wrong: 'That was {answer} in {detail}. Compare: {other} first, then {answer}.',
    },
    blue: {
      intro:
        'Keep Box on 1 and press Play the phrase with Blue note On, then switch Blue note to Off and play again. Watch the diagram climb through D (4) and E♭ (♭5) to E (5) and back down, or click any dot to hear a single note.',
    },
    backing: {
      intro:
        'Keep Key on A, lower Tempo if 84 BPM feels fast, and press Play. Follow the highlighted bar to catch bar 1 (A7); the diagram labels chord tones from the current chord while ♭5 stays at fret 6 on string 5. Switch Key to G or E when you want to move the same box.',
    },
    echo: {
      intro:
        'Press Start to hear the model lick. The first note lights up on the neck (1, fret 5 on string 6); tap the next three notes in order on the diagram (4, ♭5 and 5 on string 5, frets 5, 6 and 7). Press Play again anytime, then Next for three more phrases starting from each new lit dot.',
      ask: 'Can you echo the lick in box 1?',
      right: 'That’s the note. Find the next one, or press Next when it appears.',
      higher: 'The next note is higher. Press Play again and try a higher dot.',
      lower: 'The next note is lower. Press Play again and try a lower dot.',
      done: 'You echoed all four phrases. Play the model lick on your guitar once more and listen to E settle at the end.',
    },
  },
  check: [
    {
      question: 'What do you add to A minor pentatonic to get the A minor blues scale?',
      options: ['E♭ (♭5)', 'C♯ (3)', 'B (2)'],
      why: 'E♭ is the added blue note between D and E.',
    },
    {
      question: 'In A minor blues, how does ♭5 (E♭) usually work in a lick?',
      options: [
        'As a resting note to hold at the end of a bar',
        'As a replacement for the root A',
        'As a passing note moving into E (5) or D (4)',
      ],
      why: '♭5 creates brief tension; stepping a half step into E (5) or D (4) lets the tension settle.',
    },
    {
      question: 'Which note of A7 rubs against C when you play them together?',
      options: ['A', 'C♯', 'E'],
      why: 'C♯ is the major 3rd of A7, a half step above the ♭3 you play.',
    },
  ],
  canDo: [
    'I can hear whether a phrase passes through ♭5 or stays in plain pentatonic.',
    'I can play D–E and D–E♭–E in box 1 over the A blues backing, keeping E♭ brief and landing on E.',
    'I can sing the E landing, play the model lick on guitar, and echo new box 1 phrases by ear.',
  ],
};
