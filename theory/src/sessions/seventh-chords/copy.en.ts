import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'The 7th chord pulls home',
  summary: 'Meet dominant 7th chords: add a ♭7 to create tension that pulls powerfully back to the I chord.',
  goal: 'After this session you can hear a 7th chord, play D7, A7 and E7, and use V7 to lead back to I.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'The V chord pulls back to I.',
    'A chord has three chord tones: 1, 3, 5.',
    'Changing key keeps the numbers.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'A plain major chord sounds calm and settled.',
        'A 7th chord sounds restless, a little rough, and wants to move on.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'Add one note to a major triad—the note a whole step (two frets) below its root, written ♭7—and you get a dominant 7th chord (1, 3, 5, ♭7). In D, adding C to D–F♯–A makes D7.',
        'The “7” names the chord type (D7 is a dominant 7th chord); the Roman numeral V7 names its job in the key (D7 is V7 in G, A7 in D, E7 in A).',
        'In the key of G, D7 pulls hard to G because C (the ♭7 of D7) sits just one semitone above B (the 3 of G). On your guitar, pluck string 2 fret 1 (C) then open string 2 (B) to hear that drop.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'In each V → V7 pair below, one note drops two frets from an octave of the root down to the ♭7. Check the × marks so you skip muted strings.',
        'Pluck the changing string on its own as you switch V → V7, then strum V → V7 → I on your guitar before joining the loop.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Build the chords for Twinkle Twinkle Little Star in G again, now with V7 alongside I, IV and V. Place V7 where the tune is about to return home to I.',
        'Both V and V7 count as right, so try swapping one of those slots between V and V7 to hear the extra pull.',
        'Once all 24 slots are right, pick up your guitar and strum along with Play in G, then switch Key to D or A.',
      ],
    },
  },
  blocks: {
    plain: {
      intro: 'Press Plain major and 7th chord under Hear first to compare D and D7, then press Start for eight questions. Aim for at least 6 of 8 right on the first try; if you miss one, press Compare or set Strum speed at the top to Slow.',
      ask: 'Plain major, or 7th chord?',
      answers: {
        plain: 'Plain major',
        seventh: '7th chord',
      },
      right: 'Right: {answer} ({detail}).',
      wrong: 'That was {answer} ({detail}). Listen: first {other} ({otherDetail}), then {answer} ({detail}).',
    },
    sevenths: {
      intro: 'Switch between D and D7 (or pick another Root) and press One by one to hear the ♭7 added on top of 1, 3 and 5.',
    },
    pull: {
      intro: 'In Key G, press Stop on V7 to hear G–C–D7 left hanging, then press Resolve to I to hear D7 land on G. Try D and A in the key picker too.',
    },
    inG: {
      intro: 'Key of G: D (V) and D7 (V7). Skip strings 6 and 5 (×); on string 2, move from fret 3 (D) down to fret 1 (C, the ♭7). Press Strum on both and compare.',
    },
    inD: {
      intro: 'Key of D: A (V) and A7 (V7). Skip string 6 (×); lift your finger off string 3 fret 2 so open string 3 rings G (the ♭7). Press Strum on both.',
    },
    inA: {
      intro: 'Key of A: E (V) and E7 (V7). Strum all six strings; lift your finger off string 4 fret 2 so open string 4 rings D (the ♭7). Press Strum on both.',
    },
    loop: {
      intro: 'Press Play, wait through the four-beat count-in, then strum I–IV–V7–I with D-D-D-DU (lower Tempo if 85 BPM feels fast). Aim for two clean passes in a row in G (G–C–D7–G), then switch Key to D (D–G–A7–D) and A (A–D–E7–A).',
    },
    with7: {
      intro: 'Press Play tune to hear the melody (two slots per bar). Click a slot and pick a chord button—each button strums its chord—then press Play to test your choices and Check when ready.',
      ask: 'Pick a chord for each slot',
      result: '{right} of {total} slots right.',
      allRight: 'All slots right. Press Play and compare V with V7 where the tune returns to I.',
    },
  },
  check: [
    {
      question: 'The extra note added to a major chord to make a 7th chord is…',
      options: ['♭7', '7', '6'],
      why: 'A dominant 7th chord adds the ♭7, a whole step below the root, to a major triad (1, 3, 5, ♭7).',
    },
    {
      question: 'In the key of G, the V7 chord is…',
      options: ['D7', 'G7', 'C7'],
      why: 'The V chord in G major is D, so the V7 chord is D7.',
    },
    {
      question: 'A V7 chord creates tension that most wants to move to…',
      options: ['I', 'IV', 'vi'],
      why: 'The ♭7 of the V7 chord leans directly into the 3 of the I chord, pulling strongly home to I.',
    },
  ],
  canDo: [
    'I can hear the difference between a plain major chord and a 7th chord.',
    'I can play D7, A7 and E7.',
    'I can play I–IV–V7–I in three keys (G, D, A).',
  ],
};
