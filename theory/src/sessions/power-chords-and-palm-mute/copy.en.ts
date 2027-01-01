import type { SessionCopy } from '../types';

const listening = {
  ask: 'How were the power chords played?',
  answers: { muted: 'Palm muted', open: 'Left to ring' },
  right: 'Yes. {answer} in {detail}.',
  wrong: 'That was {answer} in {detail}. Compare: {other} first, then {answer}.',
};

export const en: SessionCopy = {
  title: 'Power chords and palm mute',
  summary: 'Give a three-chord riff a short, pitched chug and leave beat 4 quiet.',
  goal: 'Play a palm-muted power-chord riff in E, A and G and keep a full beat of rest.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: ['In 4/4, count four beats per bar.', 'Two eighth notes fit in one beat.'],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Play an E5 power chord with string 6 open and string 5 at fret 2. Pick only strings 6 and 5 twice on “1 and” and let them ring. Play the same two eighth notes again with the side edge of your picking hand resting lightly on the strings right where they meet the bridge. Listen for a shorter sound with a clear pitch; if it turns into a dead thud, slide your hand closer to the bridge or ease the pressure.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'A power chord uses just the root (1) and the 5th (7 semitones up)—two frets up on the next string. That puts E5 at string 6 open and string 5 fret 2, and A5 at string 6 fret 5 and string 5 fret 7 (optionally add the octave A on string 4 fret 7). Because there is no 3rd, the same shape fits both major and minor songs and stays clear with distortion.',
        'Palm mute uses the side of your picking hand lightly on the strings at the bridge to shorten the ring into a tight, pitched chug. A rest is different: stop both strings completely so nothing sounds at all.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Practise the E5–G5–A5 riff slowly on your guitar while counting “1 and 2 and 3 and 4 and” aloud: pick E5 (string 6 open, string 5 fret 2) twice on “1 and”, G5 (frets 3 and 5) twice on “2 and”, and A5 (frets 5 and 7) twice on “3 and”.',
        'Right on “4”, lay your picking hand lightly across strings 6 and 5 to stop them cleanly, and count all of “4 and” in complete silence. Keep the palm-muted chugs on beats 1–3 pitched and distinct from that full silent beat.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Hear the riff, name whether it was palm muted or left to ring, then echo it on your guitar before pressing Next. Begin in E and play two clean bars in a row with clear chugs and a silent beat 4 in each bar.',
        'Switch the drill to A (start on string 6 fret 5: frets 5, 8 and 10) and G (start on fret 3: frets 3, 6 and 8), then try All. From any root, move up three frets for the second chord and two more for the third, keeping beat 4 just as quiet in every key.',
      ],
    },
  },
  blocks: {
    sound: {
      ...listening,
      intro:
        'Keep Key on E. Preview Palm muted and Left to ring under Hear first, then press Start. Both versions play E5, G5 and A5 with beat 4 silent; listen to how quickly each pair cuts off. Aim for at least 6 of 8 right on the first try.',
    },
    power: {
      intro:
        'The diagram opens on A5 with 3 notes selected. Click fret 0 (open) on string 6 to move the shape to E5. Switch between 2: 1 5 and 3: 1 5 8 and press Play to hear the octave added on top, then press Under a major 3rd and Under a minor 3rd to hear the same power chord fit under both.',
    },
    mute: {
      intro:
        'Press Play on this two-bar E riff (lower Tempo if 112 BPM feels fast) and switch Palm mute between On and Off. Watch the PM blocks on the grid and hear how the short chugs contrast with the ringing chords.',
    },
    riff: {
      intro:
        'Keep Key on E and Articulation on Palm mute, then press Play (practise slower on your own first if 96 BPM feels brisk). Switch to Let ring once to hear the difference, then loop four clean bars in a row before moving Key to A and G.',
      grid: 'Power-chord riff in eighths with a rest on beat 4',
      rest: 'Rest',
      articulation: 'Articulation',
      muted: 'Palm mute',
      open: 'Let ring',
    },
    backing: {
      intro:
        'Stop the riff loop above, lower Tempo if needed, and press Play on the E minor backing (Em–Em–G–Am). Play each bar’s power chord—E5 on bars 1–2, G5 on bar 3, A5 on bar 4—palm-muted in eighths on beats 1–3 and rest on beat 4 while the backing keeps chugging. Aim for two clean four-bar passes, then switch Key to A, G or D.',
    },
    echo: {
      ...listening,
      intro:
        'Start with Key on E, tap all four beats as you listen, and echo each riff on your guitar before pressing Next. Aim for 7 or 8 of 8 right on the first try, then run another round in A, G or All.',
    },
  },
  check: [
    {
      question: 'Which notes make a two-note power chord?',
      options: ['Root and third', 'Root and fifth', 'Third and fifth'],
      why: 'A power chord pairs the root (1) and 5th (5) with no 3rd. The three-note shape adds the root an octave higher (8).',
    },
    {
      question: 'Where does the edge of your picking hand touch for a clear palm mute?',
      options: ['Over the frets', 'Halfway along the strings', 'Lightly near the bridge'],
      why: 'Light contact near the bridge shortens the sound while keeping the pitch clear.',
    },
    {
      question: 'What stays the same when you move the riff from E to A?',
      options: [
        'Two eighth notes on each of beats 1–3 and a rest on beat 4',
        'The starting fret',
        'The names of all three chords',
      ],
      why: 'Move the shape and keep the count and the rest in the same places.',
    },
  ],
  canDo: [
    'I can tell palm-muted power chords from ringing ones by ear.',
    'I can play a short palm-muted E5 and still hear its pitch.',
    'I can play the riff in E, A and G with a quiet beat 4 and an on-time restart, both solo and over the backing.',
  ],
};
