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
        'A note is a single pitch named with a letter from A to G. On guitar, the six strings are numbered from thinnest (1) to thickest (6); in standard tuning, from string 6 to string 1, the open strings are E–A–D–G–B–E.',
        'On every diagram here, string 1 sits on top and string 6 on the bottom. Fret numbers count the spaces along the neck from the nut (0 is an open string), and × means do not strum that string.',
        'Bright chords are called major (written as the letter alone, like E); dark chords are called minor (written with a lowercase m, like Em). Major and minor on the same letter differ by only one fret on one string.',
      ],
    },
    play: {
      title: 'Play',
      body: [
        'For Em, press string 5 fret 2 and string 4 fret 2 with two fingers, just behind the fret wire. Neither Em nor E has an ×, so strum down across all six strings.',
        'Keep those two fingers down and add one finger on string 3 fret 1 to play E. Pluck string 3 alone as you switch Em → E to hear open G rise one fret to G♯.',
        'Check yourself: pluck all six strings one by one on Em and on E so every string rings cleanly, then switch Em → E → Em four times without pausing.',
      ],
    },
    challenge: {
      title: 'Challenge',
      body: [
        'The app plays an open major or minor chord (E, Em, A, Am, D or Dm). Decide whether it sounds major or minor, and strum E (for major) or Em (for minor) on your guitar to check the mood — when the chord is E or Em, your chord will match it.',
        'Press Show answer to see the chord name (m means minor) and its shape, then press Next. Aim to call major or minor right on at least 8 out of 10 chords.',
      ],
    },
  },
  blocks: {
    quality: {
      intro: 'Compare Happy and Sad with Hear first, then press Start for eight questions. Aim for at least 6 of 8 right on the first try. If you miss one, use Compare to hear both again, or set Strum speed at the top to Slow.',
      ask: 'Happy or sad?',
      answers: { major: 'Happy', minor: 'Sad' },
      right: 'Right. That was {answer} ({detail}).',
      wrong: 'That was {answer} ({detail}). Listen: first {other}, then {answer}.',
    },
    strings: {
      intro: 'Press Play strings 6 → 1 (or click any dot at the nut) to hear each open string. Pluck strings 6 to 1 on your guitar and match E–A–D–G–B–E with your tuner.',
    },
    open: {
      intro: 'Pick Em, switch Labels to Notes, then press Switch to E and back: only string 3 moves, shifting one fret from open G up to G♯. Press Strum to hear the difference.',
    },
    shapes: {
      intro: 'Press Strum on Em and match it on your guitar, then do the same for E. Follow the dot positions to see which string and fret to press (ignore the small numbers inside the dots for now).',
    },
    echo: {
      intro: 'Press Start, use Play again if you need another listen, strum E or Em on your guitar, then press Show answer.',
      ask: 'Major or minor? Strum E or Em, then show the answer.',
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
      why: 'E and E minor use the same six strings; only string 3 moves one fret lower (from G♯ on fret 1 to open G).',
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
