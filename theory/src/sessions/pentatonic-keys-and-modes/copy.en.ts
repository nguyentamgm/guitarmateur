import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Keys and modes',
  summary: 'Shift box 1 to any key and play major or minor pentatonic.',
  goal: 'Use box 1 in major and minor keys by ear, and shift keys on string 6.',
  needs: 'A guitar in tune and a pick. About 15–20 minutes.',
  recap: [
    'In A minor pentatonic, box 1 starts on the root A at fret 5 on string 6 and uses five notes: A, C, D, E and G.',
    'Every major key has a relative minor 3 frets lower on string 6 (C major and A minor share the same notes).',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'You will hear a strummed major chord followed by five pentatonic notes starting on its root. Listen to the 2nd and 3rd notes: major pentatonic fits brightly inside the chord, while minor pentatonic rubs against it with a bluesy edge.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'One box 1 shape works in every key. To change key, slide the shape along string 6 to the new starting fret. To switch between minor and major, change which note inside the shape you treat as the root.',
        'One rule covers three styles: for a minor song or a blues (often on dominant 7th chords), start box 1 on the song’s root; for a bright major song, start box 1 three frets lower on its relative minor.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Comparison 1 · Same box, different root: Both tracks below start in box 1 at frets 0–3 (E, G, A, B, D). End phrases on E over the E minor rock track, then use the same frets and end on G over the G major strummed track to hear the mood flip.',
        'Comparison 2 · Same root, different mode: Tap A in both tracks. The rock track puts box 1 at frets 5–8 (A minor pentatonic); the strummed track moves box 1 three frets lower to frets 2–5 (A major pentatonic) while A stays lit as 1.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Put the rule to work across random minor, major and blues songs. Find the song’s root on string 6 first, then decide whether box 1 starts right on that root (minor or blues) or three frets lower (major).',
      ],
    },
  },
  blocks: {
    mode: {
      intro:
        'Preview Minor pentatonic and Major pentatonic under Hear first, then press Start. Aim for at least 6 of 8 right on the first try.',
      ask: 'Which pentatonic did you hear?',
      answers: { minorPenta: 'Minor pentatonic', majorPenta: 'Major pentatonic' },
      right: 'Yes. You heard {answer} over {detail}.',
      wrong: 'That was {answer} over {detail}. Compare: {other} first, then {answer}.',
    },
    keys: {
      intro:
        'Press Hear the same phrase in A minor and B minor: box 1 slides two frets up from fret 5 (A) to fret 7 (B) with the exact same fingering. Then tap another key above, such as G (fret 3), and play box 1 from that fret on string 6.',
    },
    home: {
      intro:
        'Switch Root between A minor and C major. Not a single dot moves—the same five notes (A, C, D, E, G) serve both scales, and only the root changes. Play box 1 at fret 5 on your guitar and end once on A (string 6, fret 5), then on C (string 6, fret 8) to hear the mood shift.',
    },
    major: {
      intro:
        'To play major pentatonic on a given root, place box 1 three frets lower on its relative minor and treat the major root inside the shape as 1. Starting on G major, press Root to root over a drone to hear box 1 at fret 0 (E) sound bright around G (fret 3). Then tap A above: box 1 moves to fret 2 (F♯), while your root A sits at fret 5 on string 6, fret 2 on string 3 and fret 5 on string 1.',
    },
    rockTrack: {
      intro:
        'Rock backing in E minor (Em – Em – Am – Am), box 1 at frets 0–3. Press Play (slow the tempo if 84 BPM feels fast), play short phrases in time and land on the lit chord tones—such as open string 6 (E) on Em and open string 5 (A) on Am. Aim for two clean four-bar loops, then tap A, G or C to slide the same box to a new key.',
    },
    strumTrack: {
      intro:
        'Strummed backing in G major (G – D – Em – C), box 1 at frets 0–3 (placed on E, three frets below G). Press Play and play the same open box, but end phrases on the lit G root (fret 3 on string 6 or open string 3) so it sounds major. Aim for two clean loops, then switch Key to C (frets 5–8) or A (frets 2–5).',
    },
    choose: {
      intro:
        'Press Play the vamp, click the starting fret of box 1 on string 6, then press Hear the scale over it and play box 1 on your guitar along with the vamp. Aim for 5 right in a row.',
    },
  },
  check: [
    {
      question: 'Which minor pentatonic scale uses the exact same notes as C major pentatonic?',
      options: ['E minor pentatonic', 'A minor pentatonic', 'D minor pentatonic'],
      why: 'A is the relative minor of C, 3 frets below C on the neck.',
    },
    {
      question: 'How many frets below the major root do you place box 1 to play in a major key?',
      options: ['2 frets', '3 frets', '5 frets'],
      why: 'Box 1 starts on the relative minor root, which is always 3 frets below the major root.',
    },
    {
      question: 'Why can you use minor pentatonic over a blues progression in a major key?',
      options: [
        'Because the minor 3rd rubs against the major chord to create the blues feel',
        'Because minor pentatonic has no root',
        'Because blues songs never use dominant 7th chords',
      ],
      why: 'The rub between the ♭3 in the scale and the major 3rd in the chord gives the blues its grit.',
    },
  ],
  canDo: [
    'I can hear whether a pentatonic phrase sounds bright (major) or bluesy (minor) over a major chord.',
    'I can place box 1 on string 6 for minor, major and blues songs in any key.',
    'I can play box 1 in time over the E minor rock backing and the G major strummed backing, and shift keys on the neck.',
  ],
};
