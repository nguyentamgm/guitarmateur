import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'The root: the note that sounds like home',
  summary: 'Hear when a phrase ends at home, match its root, and find it on string 6.',
  goal: 'After this session you can hear when a phrase ends at home and find its root on string 6.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'Major chords sound bright; minor chords sound dark.',
    'Count steady beats 1 2 3 4 and strum once per beat.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: ['Some endings feel finished, like a full stop. Others feel unfinished, like a question.'],
    },
    understand: {
      title: 'Understand',
      body: [
        'The resting note of a song is its root (each chord also has a root, like E for E and Em). A song "in G" has G as its root.',
        'One fret = one semitone; two frets = one whole step. Natural notes on string 6: E (0), F (1), G (3), A (5), B (7), C (8), D (10). Only E–F and B–C are one fret apart.',
        'Frets in between have two names, ♯ (1 fret up) or ♭ (1 fret down) — e.g. fret 2 is F♯ or G♭. Today only use the natural notes.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Press Play to hear the G chord. Pluck G on string 6, fret 3, on every beat 1 and hum along to match it.',
        'Then switch to A (fret 5) and E (open). You do not need chord shapes yet — they come in session 5.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'The app plays four chords and holds the last one. Focus on that final chord, find its root on string 6 (on screen or on your guitar), then check the answer.',
      ],
    },
  },
  blocks: {
    finished: {
      intro: 'Listen to four chords. Does the ending feel finished?',
      ask: 'Finished, or not?',
      answers: { finished: 'Finished', notFinished: 'Not finished' },
      right: 'Right: {answer}.',
      wrong: 'Answer: {answer}. It only feels finished on {detail}. Hear it again ending on {detail}.',
    },
    home: {
      intro: 'Switch Note names to Show to view and hear string 6, then switch to Hide and take the quiz.',
    },
    hum: {
      intro: 'G: fret 3 · A: fret 5 · E: open string 6.',
    },
    root: {
      intro: 'Click Start, listen to the final chord, and find its root on string 6.',
      ask: 'Find the root on string 6.',
      answer: 'The root is {detail}: fret {answer} on string 6.',
      replayAnswer: 'Play root note',
    },
  },
  check: [
    {
      question: 'The root of a song is…',
      options: ['the first note of the song.', 'the note the song rests on.', 'the highest note of the song.'],
      why: 'The root is the note the song rests on: it sounds like home.',
    },
    {
      question: 'One fret higher on the same string is…',
      options: ['one semitone higher.', 'one whole step higher.', 'the same note.'],
      why: 'Each fret is one semitone.',
    },
    {
      question: 'A song in the key of A has its root on string 6 at fret…',
      options: ['0', '3', '5'],
      why: 'On string 6: E (0), F (1), G (3), A (5).',
    },
  ],
  canDo: [
    'I can hear whether a phrase feels finished.',
    'I can match the root by ear.',
    'I can find that note on string 6.',
  ],
};
