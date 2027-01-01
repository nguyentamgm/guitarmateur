import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Barre chords: every key with two shapes',
  summary:
    'Move open E and A shapes up the neck with your first finger as a capo to play in any key.',
  goal: 'After this session you can play F and Bm, and move the E and A shapes along the neck to play I–IV–V and vi in any key.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'The notes on string 6: E F G A B C D at frets 0 1 3 5 7 8 10.',
    'One fret is a semitone.',
    'A capo raises every open chord.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'A chord does not live in only one place on the neck. Moving the same notes higher changes the brightness, not the chord itself.',
        'Each question plays an open chord first, then a barre chord of the same quality. Listen for whether the root stays the same or moves.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'A barre chord is an open shape pushed up the neck, with your first finger pressing across the strings like a movable capo.',
        'Two open shapes cover every major and minor chord: the E shape (root on string 6) and the A shape (root on string 5).',
        'String 5 open is A, so its first three frets give B♭ (fret 1), B (fret 2) and C (fret 3). Lower the 3rd by one fret in either shape to make it minor.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Honest advice: barre chords take weeks, not minutes. A muted or buzzing string is normal at first—focus on clear roots and steady rhythm.',
        'Place your first finger just behind the fret wire, roll it slightly onto its thumb-side edge, and keep your thumb behind the middle of the neck.',
        'For I–IV–V in any key: put I in the E shape on string 6, IV in the A shape at the same fret on string 5, and V in the A shape two frets higher.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Now add vi to play I–V–vi–IV in keys with no easy open chords. From an E-shape I chord, vi sits two frets above V in the Am shape (the same shape as Bm)—or three frets below I in the Em shape.',
        'Starting frets: F begins on string 6 fret 1 (F–C–Dm–B♭), B♭ on string 6 fret 6 (B♭–F–Gm–E♭), and E♭ on string 5 fret 6 with the A shape (E♭ at 6, B♭ at 6 E shape, Cm at 3 Am shape, A♭ at 4 E shape).',
      ],
    },
  },
  blocks: {
    same: {
      intro:
        'Press Same chord and Different chord under Hear first to compare open G against G barre (fret 3) and A barre (fret 5). Then press Start and aim for at least 6 of 8 right on the first try.',
      ask: 'Is the second chord the same chord, or a different one?',
      answers: {
        same: 'Same chord',
        different: 'Different chord',
      },
      right: 'Right: {answer} ({first}, then {second}).',
      wrong:
        'That was {answer}: {first}, then {second}. You will hear both again, then {second} as an open chord.',
    },
    slide: {
      intro:
        'Drag the Barre at fret slider from 0 (open E) to fret 1 (F), fret 3 (G) and fret 5 (A), and press Strum at each stop. Watch the root (1) on string 6 name the chord.',
    },
    eShape: {
      intro:
        'Pick F (fret 1) and G (fret 3) under Root, then switch between Major and m under Variant. Watch which single note on string 3 drops one fret to become ♭3.',
    },
    aShape: {
      intro:
        'Start on C (fret 3), then pick B♭ (fret 1) and B (fret 2) under Root. Switch B from Major to m to see Bm, and watch the 3rd on string 2 drop one fret to ♭3.',
    },
    inF: {
      intro:
        'Press Strum on each card, then fret F (E shape, fret 1) and B♭ (A shape, fret 1) on your guitar: pluck the root string alone first, then strum. The C card shows open C (root on string 5, fret 3); to practise the barre V shape, slide B♭ up two frets to fret 3.',
    },
    bm: {
      intro:
        'Bm is the Am shape barred at fret 2 (B on string 5, mute string 6). Pluck string 5 alone first, then strum until strings 5 to 2 ring cleanly.',
    },
    loop: {
      intro:
        'Press Play, wait for the 1 2 3 4 count-in, and strum I–IV–V–I in F (fret 1 → fret 1 → fret 3 → fret 1). Lower Tempo or strum once on beat 1 at first; after two clean loops, switch Key to B♭ and play the same pattern from fret 6 (B♭ at 6, E♭ at 6, F at 8).',
    },
    anyKey: {
      intro:
        'Only Roman numerals are shown. Press Play, wait for the count-in, lower Tempo if 75 BPM is fast, and follow the D-D-D-DU pattern under the bars. Play two steady loops in F, then switch Key to B♭ and E♭.',
    },
  },
  check: [
    {
      question: 'The E-shape barre at fret 3 is which chord?',
      options: ['G', 'A', 'F'],
      why: 'String 6 at fret 3 is G, so an E shape barred at fret 3 is G major.',
    },
    {
      question: 'What replaces the capo in a barre chord?',
      options: ['Your thumb.', 'Your first finger.', 'A guitar strap.'],
      why: 'Your first finger presses across the strings, taking the place of the nut or capo.',
    },
    {
      question: 'From an E-shape I chord, where is IV?',
      options: ['E shape, two frets higher.', 'A shape, two frets lower.', 'A shape, at the same fret.'],
      why: 'The 4th of any root on string 6 lies across on string 5 at the same fret, played as an A shape.',
    },
  ],
  canDo: [
    'Play F and Bm so that most strings ring cleanly.',
    'Play two clean loops of I–IV–V–I in F.',
    'Find I, IV, V and vi as barre chords in a key I choose.',
  ],
};
