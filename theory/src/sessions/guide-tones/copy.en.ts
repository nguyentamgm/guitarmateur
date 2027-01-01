import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Guide tones on the change',
  summary: 'Use the third and seventh to make a chord change audible in one short line.',
  goal: 'Land on the third of an incoming chord on beat 1, with a one-fret move in the A blues.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: [
    'The dominant 7 formula is 1, 3, 5 and ♭7.',
    'In the standard A blues, D7 first arrives in bar 5.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Each clip strums two dominant 7 chords (I7 then IV7) with one long lead note held over each chord. The first note is the key’s root. When the second chord arrives, listen to whether the lead drops down to the new chord’s 3rd or stays on the same pitch.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'The 3rd and 7th of a chord are its guide tones: they spell out the chord change more clearly than the root or 5th. Inside box 1 of the A minor blues scale, the major 3rds of A7, D7 and E7 are missing, so the line below uses each chord’s ♭7 instead.',
        'To get the major 3rd of D7 (F♯), you only need a one-fret step outside box 1. The two three-note shapes below put root, 3rd and ♭7 on strings 3, 2 and 1 so you can hear string 2 step down from G (♭7 of A7) to F♯ (3rd of D7).',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Start the A shuffle backing. In bar 4 (A7), play and sing G at fret 8 on string 2 (the ♭7 of A7). On beat 1 of bar 5 (D7), step one fret lower to F♯ at fret 7 on string 2 (the 3rd of D7) and let it ring. Rest through bars 6–12—or catch F♯ again on beat 1 of bar 10—until you land cleanly two choruses in a row.',
        'On the next pass, hold A at fret 5 on string 1 across bars 4 and 5 instead, and compare how much more clearly G → F♯ announces D7.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Scroll back to the A backing in Play. Stay on string 2 to end a short phrase across the change: play E (fret 5) on beat 3 and G (fret 8) on beat 4 of bar 4, then land on F♯ (fret 7) on beat 1 of bar 5 and let it ring. Sing F♯ before you play it, and aim for two clean choruses in a row.',
        'Once you can hear and hit the A blues change, try the optional C major ii–V–I below to use the same one-fret ♭7 → 3rd move in a new setting.',
      ],
    },
  },
  blocks: {
    third: {
      intro:
        'Keep Key on A (A7 → D7) and press both buttons under Hear first before pressing Start. Use Play again anytime, and aim for at least 6 of 8 right on the first try in A before trying another key or All.',
      ask: 'At the chord change, did the lead move to the new chord’s 3rd or stay on the key’s root?',
      answers: { third: 'Moved to the 3rd', root: 'Stayed on the root' },
      right: 'Yes. On {detail}: {answer}.',
      wrong: 'On {detail}: {answer}. Compare: {other} first, then {answer}.',
    },
    guide: {
      intro:
        'Keep Backing on 12-bar blues in A with Play the line On, then press Play the backing. Watch the line move between each chord’s ♭7 (G on A7, C on D7, D on E7). Switch Play the line Off once to try playing those targets yourself.',
    },
    one: {
      intro:
        'Press Strum to hear this three-note A7 on strings 3–2–1 (frets 6–8–5; strings 6–4 muted). Tap the ♭7 dot at fret 8 on string 2 to hear and sing G alone.',
    },
    four: {
      intro:
        'Press Strum to hear this three-note D7 on strings 3–2–1 (frets 7–7–8), and tap the 3 dot at fret 7 on string 2 to sing F♯. Alternate both shapes and listen for string 2 dropping one semitone from G to F♯.',
    },
    blues: {
      intro:
        'Keep Key on A (lower Tempo to 65–70 BPM if 80 BPM feels fast) and press Play. Marked target dots show each bar’s 3rds and ♭7s as the chord changes: F♯ (outside the A minor blues box) appears at fret 7 on string 2 once bar 5 (D7) arrives. Tap any dot to hear it, and try E or G once A feels steady.',
    },
    jazz: {
      intro:
        'Optional ii–V–I in C (Dm–G7–C–C): lower Tempo if 88 BPM feels fast and press Play. When bar 2 reaches G7, spot B at fret 7 on string 1 (3rd) and F at fret 6 on string 2 (♭7). Play F on beat 1 of bar 2 (G7), then drop one fret to fret 5 on string 2 (E, 3rd of C) on beat 1 of bar 3.',
    },
  },
  check: [
    {
      question: 'Which note is the third of D7?',
      options: ['G', 'A', 'F♯'],
      why: 'F♯ is a major third above D. It is the note you reach at fret 7 on string 2.',
    },
    {
      question: 'What role does G have over A7?',
      options: ['Third', '♭7', 'Fifth'],
      why: 'The guide-tone line begins on the ♭7 of A7 before moving to the third of D7.',
    },
    {
      question: 'When does the F♯ landing make the change clearest?',
      options: ['On beat 1 of D7', 'On beat 1 of A7', 'On beat 4 just before D7'],
      why: 'A strong beat on the new chord lets its third define the change.',
    },
  ],
  canDo: [
    'I can hear whether a lead note moves to the new chord’s 3rd or stays on the key’s root when I7 changes to IV7.',
    'I can sing G–F♯ and play it on string 2 (frets 8–7) on beat 1 as A7 changes to D7.',
    'I can lead into F♯ with E (beat 3) and G (beat 4) of bar 4 on string 2 and land cleanly on beat 1 of D7.',
  ],
};
