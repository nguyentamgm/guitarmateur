import type { SessionCopy } from '../types';

export const en: SessionCopy = {
  title: 'Happy or sad: major and minor',
  summary: 'Hear whether a chord is major or minor, and play E minor and E major.',
  goal: 'After this session you can hear whether a chord is major or minor, and play E minor and E major.',
  needs: 'A guitar tuned to standard tuning (E–A–D–G–B–E) with an external tuner. The app has no microphone and does not check your playing. About 15 minutes.',
  recap: [],
  parts: {
    listen: {
      title: 'Listen',
      body: [
        'A chord is several notes played together.',
        'Some chords sound bright or happy, some dark or sad.',
      ],
    },
    understand: {
      title: 'Understand',
      body: [
        'A note is a single pitch with a letter name from A to G. In standard tuning, the six open strings from thickest (string 6) to thinnest (string 1) are E–A–D–G–B–E (two different E pitches).',
        'Hold your guitar and pluck each open string from 6 to 1 against an external tuner before you start. On diagrams, string 1 (thinnest) is the top line and string 6 (thickest) is the bottom line; fret numbers count the spaces along the neck, with 0 at the nut for open strings.',
        'The bright chords are called major, the dark ones minor (written with a lowercase m, as in Em).',
        'In the chord diagram, dots at the nut are open strings and × means do not strum that string. Switch between E and Em: only string 3 changes, moving one fret from open G to G♯.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'Read the chord picture and press your fingers just behind the fret. Neither Em nor E has an ×, so strum down across all six strings.',
        'Play Em first with two fingers, then add one finger on string 3, fret 1 for E.',
        'Pluck or sing string 3 by itself as you switch Em → E to hear G rise one fret to G♯.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'The app plays E or Em. Play back what you heard on your guitar, then show the answer.',
        'Ten in a row is the aim.',
      ],
    },
  },
  blocks: {
    quality: {
      intro: 'Listen to the chord and notice how it feels.',
      ask: 'Happy or sad?',
      answers: { major: 'Happy', minor: 'Sad' },
      right: 'Right. That was {detail}: a {answer} chord.',
      wrong: 'That was {detail}: a {answer} chord. Both will play again.',
    },
    strings: {
      intro: 'Pluck each open string on your guitar from string 6 (thickest) to string 1 (thinnest) and match E–A–D–G–B–E with your tuner. String 1 sits at the top of the diagram.',
    },
    open: {
      intro: 'Pick E, then Em (m means minor). Dots at the nut are open strings; × means do not strum that string. Switch Labels to Notes to see G change to G♯ on string 3.',
    },
    shapes: {
      intro: 'Place your fingers just behind the fret (all six strings ring, with no ×) and strum down across all six strings. Pluck string 3 alone from Em to E to hear G move up one fret to G♯.',
    },
    echo: {
      intro: 'Listen closely, play the chord back on your guitar, then show the answer.',
      ask: 'Play back what you heard.',
      answer: 'It was {detail}.',
    },
  },
  check: [
    {
      question: 'What is the difference between E and E minor?',
      options: [
        'They are played on different strings.',
        'One note is one fret lower.',
        'It has two more notes.',
      ],
      why: 'E and E minor share the same root; only one note moves by one fret.',
    },
    {
      question: 'Which string is string 6?',
      options: [
        'The thickest string.',
        'The thinnest string.',
        'The middle string.',
      ],
      why: 'String 6 is the thickest string on the guitar.',
    },
    {
      question: 'A chord sounds dark and sad. It is probably…',
      options: [
        'A major chord.',
        'An open string.',
        'A minor chord.',
      ],
      why: 'Minor chords generally sound darker and sadder than bright major chords.',
    },
  ],
  canDo: [
    'I can hear whether a chord is major or minor.',
    'I can play Em and E and change between them.',
  ],
};
