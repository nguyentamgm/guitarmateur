import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Double stops and boogie',
  summary: 'Hear what a second string adds, then work a short double stop into a 12-bar shuffle.',
  goal: 'Keep the 12-bar boogie in time and play a short double-stop answer before the form starts over.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: [
    'In the 12-bar blues in A, the three chords are A7, D7 and E7.',
    'An octave gives the same note name at a higher or lower pitch.',
    'Resting the edge of your picking hand lightly near the bridge gives a short palm-muted chug.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Every example climbs the same four box notes as its lower line (degrees 1–♭3–4–5, which are A–C–D–E in A). Hum that lower line and listen for whether you hear one note at a time, a second note a fourth higher, or the same note doubled an octave up.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'A double stop sounds two notes together. Pressing two neighbouring strings at the same fret gives a perfect 4th (5 semitones) on every adjacent pair except strings 3 and 2, where the G–B shift narrows it to a major 3rd (4 semitones).',
        'Try strings 2 and 1 at fret 5 on your guitar: lay your index finger flat across both strings (or stack two fingers), pick each string alone so both ring cleanly, then sound E and A together. Hold that grip as you slide from fret 3 up to fret 5 with one pick stroke.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'For A7, ring open string 5 (A) together with string 4 at frets 2–4–5–4 (index on 2, ring on 4, pinky on 5). Change frets on each beat—beat 1 fret 2, beat 2 fret 4, beat 3 fret 5, beat 4 fret 4—picking each pair twice with a long–short shuffle feel (1 & 2 & 3 & 4 &). Sing the upper line E–F♯–G–F♯ (5–6–♭7–6) while open A stays put.',
        'Use the same 2–4–5–4 pattern on open string 4 plus string 3 for D7, and on open string 6 (low E) plus string 5 for E7. Add a light palm mute near the bridge once the finger stretch feels steady.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Play the boogie with the A backing and count the bars in groups of four. In bar 11, play the boogie through beat 3 (frets 2, 4 and 5). On beat 4, pick strings 2 and 1 together at fret 3 and slide both notes to fret 5 so you arrive on beat 1 of bar 12.',
        'Let E and A ring through beat 2 of bar 12, then leave beats 3 and 4 silent to move your hand back to the open A shape. Return to the boogie on beat 1 when the next chorus starts.',
      ],
    },
  },
  blocks: {
    texture: {
      intro:
        'Keep Key on A and press the three Hear first buttons side by side before pressing Start. Use Play again anytime, or Compare after a miss to hear the same phrase more slowly. Aim for 6 or 7 of 8 right on the first try in A, then try E, G or All.',
      ask: 'How many notes are sounding together, and how far apart are they?',
      answers: {
        single: 'Single notes',
        doubleStop: 'Double stops a fourth apart',
        octave: 'Octaves',
      },
      right: 'Yes. {answer}.',
      wrong: 'You heard {answer}. Listen to the same phrase more slowly.',
    },
    shapes: {
      intro:
        'Choose 4 and click fret 5 on string 2 (2/5 → 1/5, offset 0: E and A at the same fret). Next, click fret 0 (open) on string 3: the 4th shifts to string 2 fret 1 (+1, G and C) because of the G–B shift. Switch Interval to 3 to see why—open strings 3 and 2 at the same fret (G and B) are a major 3rd (4 semitones). Press Play the shape to hear each pair.',
    },
    pair: {
      intro:
        'Keep Box on 1 and choose Pair 2–1 · 5. Press Play to hear E and A together, then press Slide in to hear both strings move from fret 3 to fret 5 and match it on your guitar. Click 3–2 · 5 once to hear the G–B major 3rd (C + E) inside the same box.',
    },
    boogie: {
      intro:
        'Leave Key on A, with Quick change and Turnaround Off, lower Tempo if 96 BPM feels fast, and press Play. The neck shows the movable fretted shape (A at string 6 fret 5, D at string 5 fret 5, E at string 5 fret 7) while you play the easier open-string version—follow the 12-bar grid for changes and watch the top dot step 5–6–♭7–6 on beats 1–4. Switch Palm mute Off once to hear the top notes ring clearly, then back On, and play one clean chorus in time.',
    },
    backing: {
      intro:
        'Keep Key on A (lower Tempo if 88 BPM feels fast) and press Play. Watch the last row of the bar grid to spot bars 11 and 12, and check the box below for fret 5 on strings 2 and 1. Aim for two clean 12-bar choruses in A before trying E or G, where the box moves to the new root.',
    },
    octaves: {
      intro:
        'Optional after the boogie challenge. Switch Strings from 5/3 to 6/4 and press Play to hear the octave melody (frets 5–8–10–12–10–8–5 on string 6). On your guitar, press string 6 fret 5 (A) with your index finger and string 4 fret 7 (octave A) with your ring finger or pinky. Let the underside of your index finger touch string 5 (×)—pick string 5 alone first to check it stays dead, then brush across strings 6–5–4 so only the two A notes ring.',
    },
  },
  check: [
    {
      question: 'What makes a double stop?',
      options: [
        'Two picks on one note',
        'Two notes played one after the other',
        'Two notes sounding together',
      ],
      why: 'In the fret 5 shape on strings 2 and 1, E and A sound together.',
    },
    {
      question: 'Which line moves above the bass in the boogie?',
      options: ['5–6–♭7–6', '1–♭3–4–5', '1–5–1–5'],
      why: 'The bass stays on the chord root while the upper finger steps 5–6–♭7–6 (E–F♯–G–F♯ at frets 2–4–5–4 on A7).',
    },
    {
      question: 'When do you return to the boogie after the double-stop answer?',
      options: ['Beat 2 of bar 12', 'Beat 1 of the next chorus', 'Bar 5 of the next chorus'],
      why: 'Leave beats 3 and 4 of bar 12 silent after the slide, then start the new chorus together with the backing.',
    },
  ],
  canDo: [
    'I can tell single notes, fourth double stops and octaves apart by ear.',
    'I can keep the open bass steady and play and sing the 5–6–♭7–6 top line through the 12-bar boogie in A.',
    'I can slide into the fret 5 double stop on strings 2 and 1 across bars 11–12 and rejoin the boogie on beat 1 of the next chorus.',
  ],
};
