import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'When do the chords change?',
  summary: 'Hear the moment chords change, learn a down-up strumming pattern, and play through changes in time.',
  goal: 'After this session you can hear the moment a chord changes, and strum D-D-D-DU cleanly across chord changes.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'Beats come in groups called bars: count 1, 2, 3, 4.',
    'G, C and D are I, IV and V in the key of G.',
    'Chords usually change on beat 1.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Before naming a chord, your ear must notice when it changes.',
        'Listen through the four-beat count-in, then let bar 1 ring without tapping. Tap the button (or press Space) each time the chord changes.',
        'In this round, each chord lasts two or three bars. When the round finishes, play it again while watching the revealed bars to hear any change you missed.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'In these loops, chords change on beat 1 and last one, two or three bars (some songs also change on beat 3).',
        'In 4/4, one beat splits into two even eighth notes: count "1 and 2 and 3 and 4 and". Your hand swings down (↓) on each number and up (↑) on each "and", like a pendulum, even when it does not touch the strings.',
        'Under the pattern D-D-D-DU sit those eight slots: down (↓) on 1, 2, 3, 4 and up (↑) only on the last "and". Each dash (-) is a faint arrow in the grid below—a ghost strum where your hand passes up without touching the strings, not a rest, because the chord keeps ringing.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'First check the G, C and D shapes, then lock in the D-D-D-DU pendulum on G alone before changing chords.',
        'Watch the eight-slot row below the bars: down on 1, 2, 3, 4 and up on the final "&" after the one-bar count-in.',
        'When changing from bar 2 to bar 3, keep your strumming hand moving—lift your fretting fingers slightly early on that final upstroke (letting the open strings brush lightly) so the next chord lands cleanly on beat 1.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'First test your ear: now a chord may last one bar or two, at 90 BPM. Try switching keys between G, D and A.',
        'Then test your hands on guitar: strum D-D-D-DU over I–IV–V–I with a chord change on every single bar at 80 BPM.',
      ],
    },
  },
  blocks: {
    slow: {
      intro: 'Wait through the count-in and bar 1, then tap (or press Space) only when the chord changes. Each chord lasts two or three bars. After the round, use Play again to check any missed change or extra tap (+).',
      ask: 'Tap when the chord changes',
      result: 'You caught {caught} of {total} chord changes. Extra taps: {extra}.',
    },
    strum: {
      intro: 'The grid opens on D – D – D – D U: solid arrows hit the strings, faint arrows are ghost strums (-). Try it slowly, then click cells to explore other patterns.',
    },
    shapes: {
      intro: 'Quick reminder of G (I), C (IV) and D (V). Click any card to check its sound before strumming.',
    },
    warmup: {
      intro: 'Warm-up on G alone at 65 BPM. Count "1 & 2 & 3 & 4 &" aloud and keep your hand swinging steadily before adding chord changes.',
    },
    pattern: {
      intro: 'Two bars per chord in G at 70 BPM. Lift your fretting fingers slightly early on the final upstroke before each new chord so beat 1 lands right on time.',
    },
    fast: {
      intro: 'Now chords last one or two bars. Catch every change; extra taps are marked with + on the grid. Slow the tempo down if needed, or try keys D and A.',
      ask: 'Tap when the chord changes',
      result: 'You caught {caught} of {total} chord changes. Extra taps: {extra}.',
    },
    fastStrum: {
      intro: 'Guitar challenge: one bar per chord (I–IV–V–I) with D-D-D-DU at 80 BPM. Keep the pendulum moving on the final upstroke of every bar.',
    },
  },
  check: [
    {
      question: 'In the pattern D-D-D-DU, what happens on each dash (-)?',
      options: [
        'The hand stops moving and mutes the strings like a rest.',
        'The hand swings up without touching the strings, and the chord keeps ringing.',
        'The hand strums down softly on the thickest strings.',
      ],
      why: 'A dash (-) is a ghost strum, not a rest: your hand keeps moving up like a pendulum while the strings continue to ring.',
    },
    {
      question: 'When a chord changes after the final upstroke of a bar, the strumming hand…',
      options: [
        'keeps swinging steadily like a pendulum while the fretting hand moves.',
        'pauses on beat 4 until the fretting fingers are in place.',
        'stops on every bar line and starts again on beat 2.',
      ],
      why: 'Keeping the strumming hand steady keeps the groove alive; lifting the fretting fingers slightly early on the last upstroke helps the new chord land on beat 1.',
    },
    {
      question: 'To find the chords of a song by ear, first listen for…',
      options: ['the highest note of the melody.', 'the exact chord name right away.', 'the moment each chord changes.'],
      why: 'Before trying to name a chord, the ear must first notice when the harmony moves to a new chord.',
    },
  ],
  canDo: [
    'I can tap every chord change in an eight-bar loop by ear.',
    'I can keep the D-D-D-DU pattern moving cleanly through one-bar chord changes.',
  ],
};
