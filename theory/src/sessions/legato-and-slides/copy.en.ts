import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Legato and slides',
  summary: 'Hear how the fretting hand connects notes and play the technique marks in tab.',
  goal: 'Play a hammer-on, a pull-off and a slide from tab, with one pick stroke per pair of notes.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: [
    'The top line of tab is string 1, the thinnest string.',
    'In A minor pentatonic, box 1 has A and C at frets 5 and 8 on that string.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Two notes on the same string can connect in three ways, going up or down. Two separate picks give the second note a fresh attack. Legato (a hammer-on going up or a pull-off going down) switches pitch cleanly without a second pick. A slide lets you hear the pitch glide through the space between the frets.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'On string 1, hold fret 5 with your index finger and pick frets 5 and 8 separately first. Then try 5h8: pick fret 5 once and bring your little finger down firmly just behind fret 8 to sound the second note. This is a hammer-on, marked h.',
        'For 8p5, keep your index finger on fret 5 before picking fret 8 with your little finger. Pull your little finger slightly downward across the string as you release it — do not just lift straight up — so fret 5 rings out. This is a pull-off, marked p.',
        'For a slide (marked /), press fret 5 with your index finger, pick once, and keep steady pressure on the string as you glide up to fret 8. Hold fret 8 and add the small, even vibrato from the last session, marked ~.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Press Play on the A minor backing at 80 BPM (drag Tempo slower if it feels rushed). In bar 1 on Am, play on string 1: pick fret 5 on beat 1, hammer on to fret 8 on beat 2, pick fret 8 on beat 3, and pull off to fret 5 on beat 4. Leave bar 2 open to listen.',
        'When Dm arrives in bar 3, pick fret 5 on beat 1, slide to fret 8 on beat 2, and hold with a small vibrato through beats 3 and 4. Use bar 4 to rest and place your index finger back on fret 5. Once you get two clean four-bar loops in a row, try moving the same pattern to D or G.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Now join both halves with no empty bar in between. Press Play the tab to hear the two-bar phrase, practise it slowly on your guitar, then play along until you get two clean passes in a row: one pick stroke per pair, the second note clear, and a smooth slide into fret 8 before the vibrato starts.',
      ],
    },
  },
  blocks: {
    articulation: {
      intro:
        'Use Hear first to compare all three on the same two notes, then press Start for an 8-question round. Aim for 6 or more right on the first try.',
      ask: 'How were the two notes played?',
      answers: { picked: 'Two separate picks', legato: 'Hammer-on or pull-off', slide: 'Slide' },
      right: 'Yes. {answer}.',
      wrong: 'That was {answer}. Listen to the same pair played slower.',
    },
    techniques: {
      intro:
        'Keep Key on A. Hammer-on is already selected: press Play to hear 5h7 on string 3 and see the pitch curve jump straight up. Try Pull-off (7p5, sharp step down), Slide (5/7 on string 4, smooth ramp) and Vibrato (7~, even wave). If 5h8 feels like a stretch on string 1, warm up on 5h7 and 7p5 on string 3 with your index and ring fingers.',
    },
    backing: {
      intro:
        'Watch the highlighted bar to catch the change to the iv chord in bar 3. Stay on string 1 in box 1 for each key: frets 5 and 8 in A, 3 and 6 in G, or 10 and 13 in D.',
    },
    tab: {
      intro:
        'All six notes are on string 1: 5h8 and 8p5 in bar 1, then straight into 5/8~ in bar 2. Click any tab number to check its pitch, or press Play the tab to hear the full phrase.',
      label: 'Tab for the hammer-on, pull-off and slide phrase',
      play: 'Play the tab',
    },
    echo: {
      intro:
        'For extra ear practice, press Start to hear a three-note phrase in A minor pentatonic box 1. The first note is already marked on the neck; tap the other two notes to finish the phrase, then play it on guitar and connect any two notes on the same string with a hammer-on, pull-off or slide.',
      ask: 'Can you find the rest of the phrase in box 1?',
      right: 'Right note. Keep going, or press Next when the phrase is complete.',
      higher: 'Listen for a higher pitch.',
      lower: 'Listen for a lower pitch.',
      done: 'You echoed four phrases. Play one on your guitar and connect any two notes on the same string.',
    },
  },
  check: [
    {
      question: 'What does 5h8 tell you to do on one string?',
      options: [
        'Pick both frets separately',
        'Pick fret 5 and hammer on to fret 8',
        'Pick fret 8 and pull off to fret 5',
      ],
      why: 'The first number is the fret you pick. The h tells your fretting hand to sound the second note.',
    },
    {
      question: 'What do you prepare before playing 8p5?',
      options: [
        'Lift both fingers',
        'Move your finger along the neck',
        'Hold fret 5 while you pick fret 8',
      ],
      why: 'The lower fret is already held when your finger pulls away from fret 8 and sounds it.',
    },
    {
      question: 'What happens to the pitch during a slide?',
      options: [
        'It moves through the pitches between the frets',
        'It jumps directly to the second pitch',
        'It wavers around the starting pitch',
      ],
      why: 'Keeping the finger in contact lets the pitch change as the finger moves.',
    },
  ],
  canDo: [
    'I can tell apart two separate picks, a hammer-on or pull-off, and a slide by ear.',
    'I can play 5h8, 8p5 and 5/8~ on string 1 with one pick stroke per pair and both notes sounding clearly.',
  ],
};
