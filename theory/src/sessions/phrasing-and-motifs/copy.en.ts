import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Phrasing and motifs',
  summary: 'Repeat a short idea, change its landing with the chord, and give it room to breathe.',
  goal: 'Sing and play a three-note motif, change its ending on a new chord, and keep time through a bar of rest.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: [
    'A chord tone gives a lick a strong place to land.',
    'Keep counting through a rest so you know when to come in again.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Each clip lasts three bars over a rock backing (i–VII–VI). Tap your foot to the beat and listen for an idea you could sing back: either a three-note motif that repeats with a rest on beat 4 and changes its ending in bar 3, or a continuous stream of eighth notes that never stops.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'A motif is a short musical idea your ear recognises when it comes back. Keeping the opening notes and rhythm makes the phrase feel intentional; changing only the last note lets the same idea fit a new chord.',
        'The empty fourth bar is part of the phrase too. Leaving space lets the listener hear what you just played and gives you a clear breath before coming back in on beat 1.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Start with the first two bars over Am and G. Sing and play A–C–E on beats 1, 2 and 3 (string 6 frets 5 and 8, string 5 fret 7), then rest on beat 4. Repeat the exact same timing over G, and count out loud through bars 3 and 4 until those two bars feel steady.',
        'Now add bar 3 over F: keep A and C on beats 1 and 2, then step one fret up from E to F (string 5, fret 8—the root of F) on beat 3 and rest on beat 4. Leave bar 4 empty, count 1–2–3–4 aloud, and land back on A on beat 1 of Am. Aim for two clean four-bar loops in a row.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Press Hear the motif below to check your timing and the bar-3 F landing against the metronome click. Sing it once, then play all four bars cleanly on your guitar without the backing.',
        'Scroll back to the rock backing in Play and try one variation after two clean loops in A: either hold F through beats 3 and 4 of bar 3 while keeping bar 4 empty, or switch Key to E or D and play the same four-bar pattern from the new root on string 6 (open string 6 in E, fret 10 in D).',
        'For extra ear practice, use the exercise at the bottom to find another short box-1 idea by ear.',
      ],
    },
  },
  blocks: {
    idea: {
      intro:
        'Keep Key on A and press both buttons under Hear first before pressing Start. Use Play again anytime, and aim for at least 6 of 8 right on the first try in A before trying E, G, D or All.',
      ask: 'Did you hear a motif or a continuous run?',
      answers: { motif: 'Motif with a changed ending', noodling: 'Continuous run' },
      right: 'Yes. That was {answer} in {detail} minor.',
      wrong:
        'That was {answer} in {detail} minor. On the replay, listen for whether bar 2 repeats bar 1 with a rest on beat 4, or eighth notes keep moving without stopping.',
    },
    phrase: {
      intro:
        'Switch Backing to Rock i–VII–VI–VII (lower Tempo if 100 BPM feels fast) and press Play the backing. Follow the tab and caption through all four bars: the idea (bar 1), its repeat (bar 2), the new ending over F (bar 3), and the open bar marked “you” (bar 4). Press New idea once to see another motif keep the same four-bar shape.',
    },
    rock: {
      intro:
        'Keep Key on A (Am–G–F–G), lower Tempo to 70–75 BPM if 88 BPM feels fast, and press Play. F (string 5, fret 8) sits outside the A minor pentatonic box and appears here in the same fret range—watch it light up as 1 when bar 3 (F) arrives. Tap any dot to hear it; once A feels solid, try E or D.',
    },
    model: {
      intro:
        'Tap your foot to the clicks as A–C–E repeats on bars 1–2, then listen for F (fret 8, string 5) in bar 3 and count all four clicks through the empty fourth bar. Click any fret number on the tab to hear that note alone.',
      label: 'Tab of the four-bar motif with its changed ending and rest',
      play: 'Hear the motif',
    },
    ear: {
      intro:
        'Optional ear extension: keep Minor key on A, Length on One bar, and Help on First note given (the highlighted note is already filled in). Press Hear it, find the remaining notes on your guitar first, then click them on the neck in order. Once you get 3 ideas right on the first try, switch Help to No help.',
    },
  },
  check: [
    {
      question: 'What keeps a changed motif recognisable?',
      options: [
        'A new rhythm for every note',
        'Keeping its opening notes and rhythm',
        'Making every note longer',
      ],
      why: 'A repeated opening lets your ear recognise the idea before the ending changes.',
    },
    {
      question: 'Which ending lands on the root when the third chord is F?',
      options: ['E', 'G', 'F'],
      why: 'F (fret 8, string 5) is one fret above E (fret 7) and is the root of the F chord.',
    },
    {
      question: 'How do you keep your place through the fourth bar?',
      options: [
        'Count all four beats through the rest',
        'Skip to the top as soon as the last note stops',
        'Pick every beat',
      ],
      why: 'The backing still has four beats in the bar. Count them so the next entrance stays in time.',
    },
  ],
  canDo: [
    'I can hear the difference between a repeated motif with rests and a continuous eighth-note run.',
    'I can sing and play A–C–E on beats 1–3 with a rest on beat 4 over Am and G without losing the beat.',
    'I can change the bar-3 ending to F (fret 8, string 5), count all four beats through the empty fourth bar, and re-enter on beat 1 of Am.',
  ],
};
