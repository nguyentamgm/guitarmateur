import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'The root: the note that sounds like home',
  summary: 'Hear when a song has come home, hum its root, and find it on string 6.',
  goal: 'After this session you can hear when a song has come home, hum its root, and find that note on your thickest string.',
  needs: 'A guitar in tune. About 15 minutes.',
  recap: [
    'Major chords sound bright and minor chords sound dark; E and Em share the same root (E).',
    'Music has a steady beat, and you count it 1 2 3 4.',
    'You can strum a chord once on every beat.',
  ],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'Some endings feel finished, like a full stop at the end of a sentence.',
        'Others feel like a question: the music wants to go on.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'Every chord has its own root (E and Em both have root E), and every song also has one overall root where the whole progression rests and sounds like home.',
        'The set of notes and chords around that resting root is the song\'s key. When people say "this song is in G", G is the root of the key.',
        'One fret is one semitone; two frets make a whole step. On string 6, E–F (frets 0–1) and B–C (frets 7–8) are only one fret (one semitone) apart, with no fret between them.',
        'Between F (fret 1) and G (fret 3) sits fret 2, which has two names: F♯ (one fret above F) or G♭ (one fret below G). The other natural notes on string 6 are A (fret 5) and D (fret 10).',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'The app strums a G chord. Hum along and slide your voice up and down until one note feels at rest. That note is G.',
        'Now find it on string 6, fret 3, and pick it on every beat 1.',
        'You do not need the G chord shape yet: it comes in session 5.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'The app plays four chords in some key. Hum the note that feels like home.',
        'Click the frets on string 6 below (or pluck your own guitar) to match that note, then show the answer.',
      ],
    },
  },
  blocks: {
    finished: {
      intro: 'Listen to four chords. Does the music stop at home?',
      ask: 'Finished, or not?',
      answers: { finished: 'Finished', notFinished: 'Not finished' },
      right: 'Right: {answer}.',
      wrong: 'That was {answer}. A phrase is finished only when its last chord is the one the music wants to rest on: {detail}. Hear the four chords again, now with {detail} added at the end.',
    },
    home: {
      intro: 'Click any note on string 6 to hear it, then use the quiz until you can find G, A, C, D and E without counting.',
    },
    hum: {
      intro: 'Hum along with the G chord until one note feels at rest. Then pick G on string 6, fret 3, on every beat 1.',
    },
    root: {
      intro: 'Listen to the four chords, hum the note that sounds like home, and hunt for it on string 6.',
      ask: 'Find the root on string 6.',
      answer: 'The root is {detail}: fret {answer} on string 6.',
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
      options: ['one semitone higher.', 'two semitones higher.', 'the same note.'],
      why: 'Each fret is one semitone, so one fret up is one semitone higher.',
    },
    {
      question: 'A song in the key of A has its root on string 6 at fret…',
      options: ['0', '3', '5'],
      why: 'On string 6, A is at fret 5: E (open), F (1), G (3), A (5).',
    },
  ],
  canDo: [
    'I can hear whether a phrase has finished.',
    'I can hum the root of a chord pattern.',
    'I can find that note on string 6.',
  ],
};
