import type { MelodyEchoCopy, SessionCopy } from '../types';

const echo: MelodyEchoCopy = {
  intro:
    'Press Start and the first note lights up on the neck (start with A at fret 5 on string 6). Find the second note on your guitar, then tap its dot to check. Do the same for the third note. Press Play again whenever you need, then Next to try a few more calls.',
  ask: 'Can you find the next note?',
  right: 'That pitch matches.',
  higher: 'Try a higher pitch.',
  lower: 'Try a lower pitch.',
  done: 'You found four phrases by ear.',
};

export const en: SessionCopy = {
  title: 'Five notes in box 1',
  summary: 'Find a three-note phrase by ear in A minor pentatonic.',
  goal: 'Play a short phrase across two strings in time, then leave a clean rest.',
  needs: 'A guitar in tune and a pick. About 15–20 minutes.',
  recap: ['A is at fret 5 on string 6.', 'Hum the root to hear where a phrase can settle.'],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Press Start to hear three notes as a short tune, then hum it back with one syllable per note. On the replay, listen for whether the pitch goes up or down after the first note.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        '“Pentatonic” means five note names. Along string 6, the seven notes of A minor are A–B–C–D–E–F–G (frets 5–7–8–10–12–13–15, studied in full in session 31). Drop B (2) and F (♭6) to leave five notes: A, C, D, E and G.',
        'Measured from A against the A major scale (1–2–3–4–5–6–7), those five notes are 1 (A), ♭3 (C, 3 semitones), 4 (D, 5 semitones), 5 (E, 7 semitones) and ♭7 (G, 10 semitones).',
        'Instead of travelling up one string, you can fold those five degrees across neighbouring strings between frets 5 and 8: box 1 of A minor pentatonic. More than five dots appear because the same five notes repeat in higher octaves.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Before starting the backing, count an even “one, two, three, four” out loud. Pick A on beat one, C on two and D on three. On beat four, touch the ringing string lightly to silence it while you still say “four”, so you come back to A on beat one.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'First, find four new three-note calls by ear in box 1, humming each one before touching the guitar. Then go back to the backing in Play (Key A) and play A–C–D twice in a row. After the rest on beat four, listen for whether the second A lands cleanly on beat one.',
      ],
    },
  },
  blocks: {
    call: echo,
    tab: {
      intro:
        'Tab uses six lines: string 6 (thickest) at the bottom and string 1 (thinnest) at the top. Read left to right: a number is the fret on that string, 0 is an open string, and stacked numbers are played together. Press Play the tab, or tap any number to see its spot on the neck.',
    },
    formula: {
      intro:
        'Press Play the formula to hear A minor pentatonic along string 6 from fret 5 (A) to fret 17 (A one octave higher). Each + number shows how many frets to move next: +3 from A to C, then +2 from C to D.',
    },
    box: {
      intro:
        'Box 1 sits at frets 5–8. Switch Labels to Notes, then find A and C on string 6 (frets 5 and 8) and D on string 5 (fret 5). Tap those three dots in order, press Play the box to hear the full shape, then play A–C–D on your guitar without shifting your hand.',
    },
    fingers: {
      intro:
        'Leave From fret on 5 and Notes per beat on 1, then press Start. Alternate down and up strokes (alternate picking) and keep one finger per fret across strings 6 and 5 until a pass feels even. For A–C–D, use your index finger at fret 5, your little finger at fret 8, then move your index finger to string 5.',
    },
    backing: {
      intro:
        'Keep Key on A (slow the tempo if 80 BPM feels fast) and press Play. Play A (string 6, fret 5), C (string 6, fret 8) and D (string 5, fret 5) with down, up, down strokes, resting on beat four. Aim for two clean bars in a row, then a full four-bar loop. When the bar moves to Dm, the highlighted degrees switch to count from Dm, while your three frets stay the same.',
    },
    scales: {
      intro:
        'Preview Minor pentatonic and Major scale under Hear first, then press Start. Both phrases start on the same note and end an octave higher: listen to the jump from the first note to the second (three frets in minor pentatonic, like A to C; two frets in major scale). Aim for at least 6 of 8 right on the first try.',
      ask: 'Which scale did you hear?',
      answers: { pentatonic: 'Minor pentatonic', majorScale: 'Major scale' },
      right: 'Yes. You heard {answer} from {detail}.',
      wrong: 'That was {answer} from {detail}. Compare: {other} first, then {answer}.',
    },
    echo: {
      ...echo,
      intro:
        'Press Start to hear a call from the lit note in box 1. Find the other two notes on your guitar before tapping their dots to check, and press Next until you finish four calls.',
    },
  },
  check: [
    {
      question: 'Which degree is A in A minor pentatonic?',
      options: ['♭3', '1', '5'],
      why: 'A is the root, degree 1.',
    },
    {
      question: 'What does a number on a tab line tell you?',
      options: ['The beat', 'The finger', 'The fret'],
      why: 'The line gives the string and the number gives the fret.',
    },
    {
      question: 'What should you hear on the rest?',
      options: ['Silence from the guitar', 'The last note ringing', 'An open string'],
      why: 'Touch the strings lightly to stop them while the backing keeps going.',
    },
  ],
  canDo: [
    'I can hum a three-note call and find it in box 1.',
    'I can play a three-note phrase across two strings twice in time, with even attacks and a quiet rest.',
  ],
};
