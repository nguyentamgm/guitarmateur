import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Change the key',
  summary:
    'Move songs to other keys: keep the Roman numerals and start from a new root, or use a capo to raise open shapes.',
  goal: 'After this session you can move a I–IV–V song to the keys of G, D and A, and use a capo to reach other keys.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'I, IV and V and what each does: I sounds like home, V pulls home, IV moves away.',
    'In the key of G they are G, C and D.',
    'You found the chords of two tunes using them.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'A song can sit too high or too low for a singer, so guitarists move the whole progression to another key.',
        'Below is the same four-bar progression in two keys: G and D.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'To change key (to transpose), keep the Roman numerals and start from a new root.',
        'You can already play G, D and A with open chords. For the C row, just listen and read the chord names: C needs F, a barre chord taught in session 14, so you do not need to play it yet.',
        'Another way is a capo—a clamp placed across one fret. It raises every open shape by one semitone per fret, so familiar shapes sound in higher keys.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'To play I–IV–V in G, D and A without a capo, you only need one new open shape: A. You already know G, C and D, and you met E in session 1.',
        'Learn the A shape first, check that A, D and E ring cleanly, then play the same four-bar loop in all three keys.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'In session 8 you worked out Twinkle Twinkle Little Star in G. Now move the same 12-bar tune to D and A.',
        'Because the Roman numerals never change when a song moves key, fill the slots from the I, IV and V pattern you remember instead of guessing chord by chord.',
      ],
    },
  },
  blocks: {
    same: {
      intro:
        'Press Play on Key of G and let all four bars finish, then press Play on Key of D. Listen for how both rows move in the same way, just starting higher.',
      caption:
        'The chord names changed (G–C–D–G became D–G–A–D), but the Roman numerals I–IV–V–I and the pull back to I stayed the same.',
    },
    table: {
      intro:
        'Press Play on each row to hear I–IV–V–I in G, D, A and C. Then check the capo table below to see which key G shapes sound in on frets 1 to 5.',
      caption:
        'Example: with a capo on fret 2, G shapes (G, C, D) sound two semitones higher—in A (A, D, E). Put the capo on fret 5 and the same shapes sound in C without needing F.',
    },
    shapes: {
      intro:
        'Press Strum on each card for I, IV and V in A major. For A, mute string 6 (×), leave string 5 open for the root (1), and fret strings 4, 3 and 2 on fret 2; strum each chord slowly until every note rings clearly.',
    },
    keys: {
      intro:
        'Press Play, wait through the four-beat count-in, and strum I–IV–V–I with D-D-D-DU (lower Tempo if 80 BPM feels fast). Aim for two clean loops in G, then switch Key to D (D–G–A–D) and A (A–D–E–A).',
    },
    moved: {
      intro:
        'Start in D: press Play tune if you need a reminder, click the chord buttons to fill all 24 slots, then press Play and Check. Once every slot is right, switch Key to A—your numerals stay and turn into A, D and E—press Play and strum along on guitar in both D and A.',
      ask: 'Pick a chord for each slot',
      result: '{right} of {total} slots right.',
      allRight: 'All right: the same Roman numerals work in both D and A.',
    },
  },
  check: [
    {
      question: 'When a song changes key, what stays the same?',
      options: ['The Roman numerals', 'The chord names', 'The fretboard positions'],
      why: 'The relationships between chords (I, IV, V) stay the same; only the root and chord symbols change.',
    },
    {
      question: 'I–IV–V in the key of A is…',
      options: ['A, D, E', 'G, C, D', 'D, G, A'],
      why: 'In A major, degree 1 is A, degree 4 is D, and degree 5 is E.',
    },
    {
      question: 'G shapes with a capo on fret 2 sound in the key of…',
      options: ['A', 'B', 'A♭'],
      why: 'A capo on fret 2 raises every pitch by two semitones: G raised two semitones is A.',
    },
  ],
  canDo: [
    'I can play I–IV–V–I cleanly in G, D and A.',
    'I moved Twinkle Twinkle Little Star to D and A using the same Roman numerals.',
    'I can say what a capo on fret 2 does to G shapes.',
  ],
};
