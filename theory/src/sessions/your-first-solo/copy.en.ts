import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Your first solo',
  summary: 'Find the key by ear, build a phrase over the changes and listen back to a full take.',
  goal: 'After this session you can use a four-step routine to solo over a new song and revise one landing by ear.',
  needs: 'A guitar in tune. About 20 minutes.',
  recap: [
    'The key helps you choose a scale. The chord under your phrase gives you a landing note.',
    'Repeat the rhythm of a short motif so you can recognise it when its notes change.',
  ],
  parts: {
    listen: {
      title: 'Find the key by ear',
      body: [
        'Start with a backing whose key is hidden. Listen for the chord it settles on at the end, then find its root and decide whether it sounds major or minor.',
      ],
    },
    understand: {
      title: 'A four-step solo routine',
      body: [
        '1. Find the root by humming where the song settles and matching it on string 6. 2. Choose a scale by testing major and minor on that root—pick the matching pentatonic, or minor pentatonic with the blue note for blues.',
        '3. Plan your phrase: count the form, pick a chord tone for two changes and leave space around a short motif. 4. Play a full pass, count through the rests, then listen back and compare one landing against a nearby chord tone.',
        'On G–D–Em–C, root G sits at fret 3 on string 6, so G major pentatonic in open position (frets 0–3) fits the whole loop. Aiming for A (the 5 of D) and G (the ♭3 of Em) lets the listener hear the changes.',
      ],
    },
    play: {
      title: 'Play through the changes',
      body: [
        'First hear a single-note guide line follow each chord, then play a four-bar motif over the G–D–Em–C loop on your guitar.',
      ],
    },
    challenge: {
      title: 'Record, compare and play a full pass',
      body: [
        'First, tap your take on the on-screen neck to compare an outside landing with a chord tone. The chord-tone counts are feedback for that take.',
        'Then go back to the G pop backing in Part 3 and solo through one full four-bar pass on your guitar. Name the two chord changes you are aiming for before you press Play, count through your planned rests, bring back your motif and listen for both landings.',
      ],
    },
  },
  blocks: {
    key: {
      intro:
        'Press Start. Before pressing Show answer, hum the root, match it on string 6 and decide whether major or minor pentatonic fits. After checking, press Next to try the other hidden key.',
      ask: 'Which note feels like the root? Which chord on it fits, major or minor?',
      answer:
        'Root {detail}, string 6 fret {fret}. Start with {detail} {answer} pentatonic. Press Hear the root, then Play again to test that scale over the backing.',
      replayAnswer: 'Hear the root',
    },
    scale: {
      intro:
        'Select Pop I–V–vi–IV (key G), press Play the backing and switch Scale between The one that fits and The wrong one to hear why the scale choice matters. Then try 12-bar blues, Rock i–VII–VI–VII and Jazz ii–V–I—hear the brighter major pentatonic over blues and the extra major-scale notes in jazz. Press Stop before moving on.',
    },
    guide: {
      intro:
        'Select Pop I–V–vi–IV (key G), keep Play the line set to On and press Play the backing. Listen to the single note at the start of each bar, then switch Play the line to Off and play those beat-1 targets on your guitar. Try one pass on another style too.',
    },
    pop: {
      intro:
        'Keep Key on G and press Play (lower Tempo to 70 BPM if 88 feels fast). Play two notes on beats 1–2 and count beats 3–4 silent in each bar: G (open string 3, 1) → B (open string 2, 3) on G; A (fret 2 string 3, 5) → B (open string 2) on D; G (open string 3, ♭3) → B (open string 2, 5) on Em; E (fret 2 string 4, 3) → G (open string 3, 5) on C. Aim for two clean loops in G, then try C, D or A using the lit chord tones.',
    },
    record: {
      intro:
        'Select Pop I–V–vi–IV (key G) and lower Tempo if you want more time to click. Press Record and tap the four-bar motif, but on bar 2 (D) tap fret 2 on string 4 (E, an unlabelled dot) instead of fret 2 on string 3 (A, labelled 5) so bar 2 gets a cross. After the pass, use Hear it back on Your take and Fixed landings to compare the D bar, decide which landing you prefer, then press Record again with your chosen note.',
    },
  },
  check: [
    {
      question: 'What helps you choose a pentatonic for an unfamiliar song?',
      options: [
        'Find the root and test major or minor.',
        'Start at the highest fret.',
        'Match the tempo of the last song.',
      ],
      why: 'The root tells you where to put the box. The key and style help you choose the scale.',
    },
    {
      question: 'Why does A work as D arrives in the G pop loop?',
      options: ['It is the root of the key.', 'It is the third of Em.', 'It is the fifth of D.'],
      why: 'You chose A from the chord you are moving into. It is the 5 of D.',
    },
    {
      question: 'What can you learn by comparing your take with Fixed landings?',
      options: [
        'How fast you played every note.',
        'How one nearby chord tone changes the sound of an arrival.',
        'How many rests you should fill.',
      ],
      why: 'Fixed landings moves a bar’s first note to the nearest chord tone when it falls outside the chord. Use your ear to decide which landing you prefer.',
    },
  ],
  canDo: [
    'On my guitar, I kept my place through a full form, including the rests.',
    'I brought back a motif I could recognise.',
    'I named two chord changes before playing and heard my chosen landing at both.',
  ],
  practiceLabel: 'Practise the 12-bar A blues in Practice →',
};
