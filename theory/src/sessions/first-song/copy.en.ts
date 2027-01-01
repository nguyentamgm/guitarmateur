import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Your first song by ear',
  summary:
    'Match chords to a melody: try I, then V, then IV, using strong-beat notes as a clue to test the right chord.',
  goal: 'After this session you can find the chords for a melody by ear using I, IV and V.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'I, IV, V are the main chords of a major key (G, C, D in the key of G).',
    'The I chord sounds like home, V pulls home, and IV moves away.',
    'Chords usually change on beat 1 or beat 3 of a bar.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Some songs need only one chord for the whole tune. Frère Jacques sits over the I chord (G) from start to finish.',
        'Each bar below is split into two chord slots: beat 1 and beat 3. Notice how no slot clashes with the melody.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'A melody note on a strong beat (beat 1 or beat 3) is often a chord tone: degree 1, 3 or 5 of the chord underneath.',
        'In G major, G (I) is G–B–D, C (IV) is C–E–G, and D (V) is D–F♯–A. The 1, 3 and 5 dots on each card below are chord degrees counted from that chord’s own root, not from the key: in C, G is the 5th even though G is degree 1 of the key.',
        'Because two chords can share a note (G is in both G and C), one note is only a clue. Start with I; if it clashes, test V, then IV, and listen to how the phrase moves.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'This eight-bar progression is from a familiar nursery rhyme: six bars of I (G) and two bars of V (D, on bars 3 and 7).',
        'Keep your strumming hand moving steadily in D-D-D-DU. Lower Tempo first if 80 BPM feels rushed.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Work out the chords for two melodies by ear in G major. Each bar has two slots: beat 1 and beat 3.',
        'Start with I; if it clashes or two chords share the melody note, test V or IV and listen to the rest of the phrase.',
        'Click any slot to select it, click a chord button to fill it, and press Play to hear your choices with the melody before pressing Check. If any slot is marked ✗, click it to try another chord or press Show answer to hear the reference.',
      ],
    },
  },
  blocks: {
    listenSong: {
      intro:
        'All 16 slots are set to I (G). Press Play to hear Frère Jacques with the I chord, or Play tune for the melody alone, then press Check.',
      ask: 'Pick a chord for each slot',
      result: '{right} of {total} slots right.',
      allRight: 'Every slot fits the I chord!',
    },
    chords: {
      intro:
        'Press Strum on each card to hear G (I), C (IV) and D (V). The highlighted 1 marks each chord’s root, and clicking any dot plays that chord tone.',
    },
    playMary: {
      intro:
        'Press Play, wait through the four-beat count-in, then strum along with D-D-D-DU at 80 BPM. Aim for two clean loops in a row without stumbling on bars 3 and 7.',
    },
    challengeMary: {
      intro:
        'Song 1 (8 bars): press Play tune to hear the melody alone, fill each slot with I, IV or V, test with Play, then press Check.',
      ask: 'Pick a chord for each slot',
      result: '{right} of {total} slots right.',
      allRight: 'All right: Mary Had a Little Lamb uses only I and V.',
    },
    challengeTwinkle: {
      intro:
        'Song 2 (12 bars): this tune uses I, IV and V, and most bars change chord on beat 3 (the second slot). Press Play tune first, test your choices with Play, then press Check.',
      ask: 'Pick a chord for each slot',
      result: '{right} of {total} slots right.',
      allRight: 'All right: Twinkle Twinkle Little Star uses I, IV and V.',
    },
  },
  check: [
    {
      question: 'When a melody note lands on beat 1, it is often…',
      options: ['a chord tone of the chord playing.', 'the 7th degree of the scale.', 'any random note.'],
      why: 'Strong beats often carry a chord tone (1, 3 or 5 of the underlying chord), which gives a clue—if two chords share that note, listen to the surrounding phrase to choose.',
    },
    {
      question: 'When searching for chords by ear, which chord should you try first?',
      options: ['IV', 'I', 'V'],
      why: 'Start with I because it sounds like home. If it clashes, try V, then IV.',
    },
    {
      question: 'In the key of G, the notes of the IV chord (C) are…',
      options: ['G, B, D', 'D, F♯, A', 'C, E, G'],
      why: 'The IV chord built on degree 4 (C) is C major, containing C (root), E (3rd), and G (5th).',
    },
  ],
  canDo: [
    'I can hear when a tune stays on the I chord and tell when a chord clashes with the melody.',
    'I can strum the eight-bar I–V progression cleanly with D-D-D-DU in time.',
    'I can work out the chords for a simple tune by ear using I, IV and V (trying I, then V, then IV).',
  ],
};
