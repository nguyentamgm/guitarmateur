import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Bends and vibrato',
  summary: 'Match a bend to a fretted note, hold the pitch, and add vibrato.',
  goal: 'Bend up a whole step to a target pitch and return to that pitch after a small vibrato.',
  needs: 'A guitar in standard tuning. About 15–20 minutes.',
  recap: [
    'Two frets on the same string span a whole step.',
    'In A minor pentatonic (A–C–D–E–G), D is degree 4 (string 3, fret 7) and E is degree 5 (string 3, fret 9).',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Hum the first note, then listen as the second note starts lower and bends up. Does it stop below the pitch you hummed (flat), match it (on pitch), or go past it (sharp)?',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'On string 3, pick E at fret 9. Then put your ring finger on D at fret 7, with your index and middle fingers on frets 5 and 6 behind it on the same string to help push. Pick D and push the string up toward string 4 until the pitch matches E.',
        'Hold the bend and compare it with fretted E: flat stops below it, sharp goes above it. The three whole-step bends in the diagram each have a target two frets up; the ♭3 curl is a small nudge toward 3 with no fixed target.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Press Play on the A shuffle at 72 BPM (drag Tempo slower if it feels rushed). In bar 1 on A7, pick E at fret 9 on string 3 on beat 1. On beat 2, pick D at fret 7 on string 3, bend up to E, and hold through beats 3 and 4. Repeat on bar 2 and the other A7 bars.',
        'Once you hit E cleanly two bars in a row, add vibrato during beats 3 and 4: ease the bend slightly and push back to E in small, even waves, then settle back on E. When A feels steady, try G or E to move the same 4 → 5 bend to a new fret.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'Aim for 7 or 8 right on the first try in the listening round. Then test your own bend on guitar: on string 3, pick E at fret 9, bend D at fret 7 up to match it, and hold for two beats.',
        'Listen for any drift while you hold. Add a small, even vibrato, let the pitch settle, then pick fretted E at fret 9 again to check where you landed.',
      ],
    },
  },
  blocks: {
    pitch: {
      intro:
        'Use Hear first to compare Flat, On pitch and Sharp before pressing Start. In each question, the first note is the target; judge the held pitch at the end of the bend.',
      ask: 'Where did the bend land?',
      answers: { flat: 'Flat', inTune: 'On pitch', sharp: 'Sharp' },
      right: 'Right: {answer} ({detail} bend).',
      wrong:
        'That {detail} bend was {answer}. The replay plays the target note, then an on-pitch bend.',
    },
    bends: {
      intro:
        '4 → 5 is selected first. Press Target, then the bend, and watch the line rise to the dashed target. Try ♭7 → 1 and ♭3 → 4, then select ♭3 curl to hear the smaller push.',
    },
    backing: {
      intro:
        'Watch the highlighted bar to spot A7 at the start of the chorus. Press Stop whenever you want to check fretted E at fret 9 on string 3.',
    },
    match: {
      intro:
        'Press Start for a fresh 8-question round (skip Hear first if you feel ready). Keep the target in your ear and judge the pitch where the bend settles.',
      ask: 'Where did the bend land?',
      answers: { flat: 'Flat', inTune: 'On pitch', sharp: 'Sharp' },
      right: 'Right: {answer} ({detail} bend).',
      wrong:
        'That {detail} bend was {answer}. The replay plays the target note, then an on-pitch bend.',
    },
  },
  check: [
    {
      question: 'Which fret gives the target for a whole-step bend from fret 7 on string 3?',
      options: ['Fret 8 on string 3', 'Fret 9 on string 3', 'Fret 7 on string 2'],
      why: 'A whole step is two frets (two semitones) on the same string, so fret 9 is the target.',
    },
    {
      question: 'The bend rises but settles below the reference E. Where did it land?',
      options: ['Flat', 'On pitch', 'Sharp'],
      why: 'Flat means the pitch stopped below the target.',
    },
    {
      question: 'What should you hear when your vibrato on the bent E settles?',
      options: ['The fretted D', 'A pitch above E', 'The same E you used as a reference'],
      why: 'Use small, even pitch waves, then settle back on the matched E.',
    },
  ],
  canDo: [
    'I can hear whether a bend lands flat, on pitch, or sharp against its target.',
    'I can bend D (fret 7) up to E (fret 9) on string 3, hold the pitch for two beats, add a small vibrato, and settle back on E.',
  ],
};
