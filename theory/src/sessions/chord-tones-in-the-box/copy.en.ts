import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Chord tones in the box',
  summary: 'Keep one scale shape and find the notes that belong to each chord as it sounds.',
  goal: 'Land on a note of the incoming chord on beat 1 and hear how it fits.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: [
    'You can play the same pentatonic box across a progression in one key.',
    'Chord degrees are counted from the root of the chord you hear.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Each clip strums one chord, plays two short lead notes, then holds a third note. Hum that long last note against the chord: a chord tone feels settled, while an outside note feels unresolved and wants to move.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'The scale gives you the notes that fit the key. The chord playing right now tells you which of those notes make the strongest landings.',
        'A triad holds a root (1), a 3rd and a 5th; a seventh chord adds a 7th. Scale notes outside the chord add brief tension and work best on the way into a chord tone.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Keep your hand in box 1 of A minor pentatonic (frets 5–8). Start with just the first two bars: on beat 1 of Am, play E at fret 5 on string 2 (the 5th of Am); on beat 1 of G, play G at fret 8 on string 2 (the root of G). Let G ring or rest through bars 3 and 4, then repeat.',
        'Once two loops feel steady, add bar 3 (F): play A at fret 5 on string 1 (the 3rd of F) or C at fret 5 on string 3 (the 5th of F) on beat 1, then return to G at fret 8 on string 2 for bar 4. Aim for four clean loops in a row.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Switch to G major pentatonic in open position (frets 0–3) over G–D–Em–C. On beat 1 of each bar, play one chord tone: open string 2 on G (B, the 3rd), fret 3 string 2 on D (D, the root), open string 1 on Em (E, the root), and fret 3 string 1 on C (G, the 5th).',
        'Hold that four-bar path cleanly for two loops. On the next pass, swap at least two landings for a different highlighted chord tone—for example, fret 2 string 3 on D (A, the 5th) or open string 1 on C (E, the 3rd)—and listen to how the same note shifts colour when the chord changes.',
      ],
    },
  },
  blocks: {
    landing: {
      intro:
        'Press Chord tone and Outside the chord under Hear first to compare both endings over Am before pressing Start. Focus on the held last note; aim for at least 6 of 8 right on the first try.',
      ask: 'Does the last note belong to the chord?',
      answers: { chordTone: 'Chord tone', outside: 'Outside the chord' },
      right: 'Yes. The landing was {detail}.',
      wrong: 'That was {answer}: {detail}. Compare: {other} first, then {answer}.',
    },
    intervals: {
      intro:
        'Chord tones are named by interval from the chord root. Root C sits at fret 3 on string 5. Click fret 7 on string 5 (E) and press Play apart, then together to hear a major 3rd. Press Lower ½ step, then Play apart, then together again to hear a minor 3rd.',
    },
    scale: {
      intro:
        'Choose Rock i–VII–VI–VII and press Play the backing. Keep your eyes on box 1 of A minor pentatonic (frets 5–8) and listen to the chord roots shift underneath. Switch Scale to The wrong one once to hear why the matching box matters.',
    },
    tones: {
      intro:
        'Choose Rock i–VII–VI–VII here too. While stopped, click Am, G and F under Chord and watch which dots light up inside frets 5–8, labelled by their degree in each chord. Press Play the backing to follow the lit notes as each bar arrives.',
    },
    rock: {
      intro:
        'Keep Key on A (full chords Am–G–F–G) and press Play. Coloured dots mark the current chord tones, numbered from that chord’s root. Lower Tempo to 70 BPM if the changes feel quick; once A feels easy, try E or D.',
    },
    pop: {
      intro:
        'Keep Key on G, lower Tempo if needed, and press Play. Watch the highlighted dots shift on each new bar, then try C, D or A once you can land cleanly in G.',
    },
  },
  check: [
    {
      question: 'What role does E have over Am?',
      options: ['Root', 'Fifth', 'Minor third'],
      why: 'Am contains A, C and E. E is seven semitones above A.',
    },
    {
      question: 'What changes as Am moves to G while you keep the same scale box?',
      options: ['Which notes belong to the sounding chord', 'The frets in the box', 'The tuning'],
      why: 'The chord changes under the same scale notes, so their roles change.',
    },
    {
      question: 'What can an outside note do in a phrase?',
      options: ['Change the key by itself', 'Move beat 1', 'Create tension before a chord tone'],
      why: 'Try the outside note briefly, then hear what happens when you land on a note in the chord.',
    },
  ],
  canDo: [
    'I can hear whether a held landing note belongs to the chord or sits outside it.',
    'I can stay in A minor pentatonic box 1 and land on E over Am, G over G and A or C over F on beat 1.',
    'I can land on a chord tone on beat 1 of each bar over the G major backing, then choose a different chord tone on the next pass.',
  ],
};
