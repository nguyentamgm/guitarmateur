/**
 * The ear trainer's interface strings. English is the source; `vi` must have exactly the same keys
 * and placeholders (i18n.test.ts). Words follow docs/glossary.md (glossary.test.ts).
 */
import type { Lang } from './lang';

/** A playable level's words (docs/ear-levels.md), by answer id (`String(id)`) where they name one. */
export interface PlayText {
  /** The intro: what to listen for, in one or two plain sentences. */
  readonly intro: string;
  /** The question, under Play again. */
  readonly question: string;
  /** Each answer button. */
  readonly answers: Readonly<Record<string, string>>;
  /** What each answer sounds like, for "Listen: …", "Right: …" and "Not quite: …". */
  readonly heard: Readonly<Record<string, string>>;
  readonly tip: string;
  /** What a passed round shows the learner can now hear: "You can now hear {learned}." */
  readonly learned: string;
}

/** Each level's words for the map, by level id. */
export interface LevelText {
  readonly name: string;
  /** One line: what you'll learn. */
  readonly learn: string;
}

const en = {
  /** The tab title. */
  appName: 'Ear training · Guitarmateur',
  /** The site name in the header, the same on every page. */
  brand: 'Guitarmateur',
  langLabel: 'Language',
  langName: { en: 'English', vi: 'Tiếng Việt' },
  settingsLabel: 'Settings',
  closeLabel: 'Close',
  themeLabel: 'Appearance',
  themeName: { system: 'System', light: 'Light', dark: 'Dark' },
  navLabel: 'Sections',
  navLessons: 'Theory',
  navArpeggios: 'Arpeggios',
  navLegato: 'Legato',
  navPractice: 'Practice',
  navEar: 'Ear training',
  kicker: 'Train your ear',
  title: 'Ear training',
  keyName: '{tonic} {mode}',
  modeName: { major: 'major', minor: 'minor' },
  next: 'Next',
  stripLabel: 'Answer by degree: one string, fret 0 is the root',
  /** The visible label first (WCAG 2.5.3, label in name), then how it is said. */
  cellLabel: '{shown} ({spoken}), fret {fret}',
  /** Each degree as spoken, by id: what a screen reader says for an answer button. */
  spoken: {
    '1': 'one',
    b2: 'flat two',
    '2': 'two',
    b3: 'flat three',
    '3': 'three',
    '4': 'four',
    '#4': 'sharp four or flat five',
    '5': 'five',
    b6: 'flat six',
    '6': 'six',
    b7: 'flat seven',
    '7': 'seven',
  },
  footer: 'Sound is synthesized in your browser. Nothing is tracked or uploaded.',
  /** The neck window after an answer. */
  neckLabel: 'On the neck: {degree} ({note}) in {key}, from the root on string {string}',
  neckWords: { fret: 'fret {n}', string: 'string {n}', root: 'root', target: 'the note you heard' },
  /** The beginner levels (docs/ear-levels.md). The welcome, first visit only. */
  welcomeTitle: 'Train your ear, one small step at a time',
  welcomeLines: {
    noMusic:
      "You don't need to know anything about music. You only need your ears, and later your guitar.",
    time: 'Each level takes a few minutes. 10 minutes a day is plenty.',
    headphones:
      '🎧 Headphones or good speakers help. A phone speaker can make low notes hard to hear.',
  },
  checkSound: 'Check my sound',
  soundCheckQuestion: 'Can you hear the guitar?',
  yes: 'Yes',
  no: 'No',
  soundCheckHelp: 'Turn up the volume. On an iPhone, turn off the silent switch. Then try again.',
  tryAgain: 'Try again',
  levelsNoAudio:
    'Sound could not start in this browser, so the levels cannot play. On an iPhone, turn off the silent switch, then try again.',
  /** The level map. */
  mapTitle: 'Your levels',
  mapProgress: '{done} of {total} levels complete',
  continue: 'Continue',
  /** The visible label first (WCAG 2.5.3), then where it goes. */
  continueLabel: 'Continue: level {n}, {name}',
  moreSoon: 'More levels are on the way.',
  stageTitle: 'Stage {n} · {name}',
  stages: {
    1: 'Hearing differences',
    2: 'Feelings',
    3: 'Finding the root',
    4: 'The soloing notes',
    5: 'On your guitar',
    6: 'Chords and progressions',
  },
  levelNumber: 'Level {n}',
  levelState: {
    locked: 'Locked',
    ready: 'Ready',
    done: 'Done · best {best} of {total}',
    soon: 'Coming soon',
  },
  howItWorks: 'How does this level work?',
  howItWorksLabel: 'How does this level work? Level {n}, {name}',
  levels: {
    1: { name: 'Same or different?', learn: 'Tell if two notes are the same.' },
    2: { name: 'Higher or lower?', learn: 'Hear which way a note moved.' },
    3: { name: 'Up or down?', learn: 'Follow the shape of a short tune.' },
    4: { name: 'Close or far?', learn: 'Feel the distance between two notes.' },
    5: { name: 'Happy or sad?', learn: 'Hear if a chord sounds happy or sad.' },
    6: { name: 'Finished or not?', learn: 'Hear when a tune has come home.' },
    7: { name: 'Root or not?', learn: 'Find the note that sounds like home.' },
    8: { name: 'Root or 5?', learn: 'Your first named note after the root: the 5.' },
    9: { name: '1, 3 or 5: happy', learn: 'Hear the 3, the note that makes a chord happy.' },
    10: { name: '1, ♭3 or 5: sad', learn: 'Hear the ♭3, the note that makes a chord sad.' },
    11: { name: 'Add ♭7', learn: 'The note that makes a riff sound like rock or blues.' },
    12: { name: 'Add 4: the minor pentatonic', learn: 'All five notes of the minor pentatonic.' },
    13: { name: 'The blues note', learn: 'The ♭5, the tense note of the blues scale.' },
    14: { name: 'See it on the neck', learn: 'Where each sound you know sits on the guitar.' },
    15: {
      name: 'Find the root on your guitar',
      learn: 'Hear a song, then find its root on your own guitar.',
    },
    16: {
      name: 'Major, minor or dominant 7th?',
      learn: 'Hear the tense ♭7 of a dominant 7th chord.',
    },
    17: {
      name: 'Chord progressions',
      learn: 'Tell common four-bar progressions apart by ear.',
    },
  } as Readonly<Record<number, LevelText>>,
  /** The words of each level that can be played so far, by level id. */
  play: {
    1: {
      intro: "You'll hear two notes. Are they the same note, or different?",
      question: 'Were the two notes the same, or different?',
      answers: { same: 'Same', different: 'Different' },
      heard: { same: 'the two notes are the same', different: 'the two notes are different' },
      tip: 'Hum the first note quietly, then compare.',
      learned: 'if two notes are the same or different',
    },
    2: {
      intro:
        "You'll hear two notes. Is the second one higher or lower than the first? 'Higher' is the sound of a thinner string, or a fret closer to your body.",
      question: 'Was the second note higher or lower?',
      answers: { higher: 'Higher', lower: 'Lower' },
      heard: { higher: 'the second note is higher', lower: 'the second note is lower' },
      tip: "Many people mix up 'higher' and 'louder'. Higher means thinner, like a bird; lower means deeper, like a big drum.",
      learned: 'which way a note moved',
    },
    3: {
      intro: "You'll hear three notes. Does the tune go up or down?",
      question: 'Did the tune go up or down?',
      answers: { up: 'Up', down: 'Down', upDown: 'Up, then down', downUp: 'Down, then up' },
      heard: {
        up: 'the tune goes up',
        down: 'the tune goes down',
        upDown: 'the tune goes up, then down',
        downUp: 'the tune goes down, then up',
      },
      tip: 'Hum along quietly, and feel which way your voice moves.',
      learned: 'which way a short tune goes',
    },
    4: {
      intro:
        "You'll hear two notes. Are they close together, or far apart? Close means 1 or 2 frets apart; far means a big jump.",
      question: 'Were the two notes close together, or far apart?',
      answers: { close: 'Close', far: 'Far' },
      heard: { close: 'the notes are close together', far: 'the notes are far apart' },
      tip: 'In a solo, most notes move to a close neighbour; a big jump stands out.',
      learned: 'how far apart two notes are',
    },
    5: {
      intro: "You'll hear a chord: several notes played together. Does it sound happy or sad?",
      question: 'Did the chord sound happy or sad?',
      answers: { major: 'Happy', minor: 'Sad' },
      heard: { major: 'the chord sounds happy', minor: 'the chord sounds sad' },
      tip: 'A happy chord sounds bright and open; a sad one sounds darker, a little heavy.',
      learned:
        'if a chord sounds happy or sad. Musicians call the happy chord major and the sad one minor',
    },
    6: {
      intro:
        "You'll hear a few chords. Does it sound finished, like the end of a song, or does it sound like it should keep going?",
      question: 'Did it sound finished, or not?',
      answers: { finished: 'Finished', notFinished: 'Not finished' },
      heard: {
        finished: 'it sounds finished: it came home',
        notFinished: 'it does not sound finished: it wants to keep going',
      },
      tip: 'Listen to the last chord: does it feel like resting at home, or like a question?',
      learned: 'when a tune has come home',
    },
    7: {
      intro:
        "Every song has one note that feels like home: musicians call it the root. You'll hear some chords, then one note. Is it the root, or not?",
      question: 'Was that note the root?',
      answers: { '1': 'Root', notRoot: 'Not the root' },
      heard: {
        '1': 'the root, the note that sounds like home',
        notRoot: 'not the root: it wants to move',
      },
      tip: 'A note that is not the root wants to go somewhere; the root can rest.',
      learned: 'the root, the note that sounds like home',
    },
    8: {
      intro:
        'After the root, the most solid note is called 5. It sounds strong, but not quite home. Musicians call the root 1.',
      question: 'Was that note 1 (the root) or 5?',
      answers: { '1': '1 (root)', '5': '5' },
      heard: { '1': '1, the root', '5': '5, strong but not quite home' },
      tip: 'Power chords, the chords of rock music, are just 1 and 5 together.',
      learned: 'the root and the 5',
    },
    9: {
      intro:
        'Remember happy chords? They have three notes: 1, 3 and 5. The 3 is the one that makes them happy.',
      question: 'Was that note 1, 3 or 5?',
      answers: { '1': '1', '3': '3', '5': '5' },
      heard: { '1': '1, the root', '3': '3, the happy note', '5': '5' },
      tip: 'The 3 sits between the root and the 5: it is the note that gives the chord its colour.',
      learned: 'the 1, 3 and 5 of a happy chord',
    },
    10: {
      intro:
        'Sad chords have a 3 that is one fret lower. Musicians call it flat 3, written ♭3. This is the note that makes the blues sound bluesy.',
      question: 'Which note was that?',
      answers: { '1': '1', b3: '♭3', '3': '3', '5': '5' },
      heard: { '1': '1, the root', b3: '♭3, the sad note', '3': '3, the happy note', '5': '5' },
      tip: '"Flat" means one fret lower: ♭3 is one fret under 3.',
      learned: 'the ♭3 that makes a chord sad',
    },
    11: {
      intro:
        "One more note: ♭7, two frets below the root. It's the note that makes a riff sound like rock or blues.",
      question: 'Which note was that?',
      answers: { '1': '1', b3: '♭3', '5': '5', b7: '♭7' },
      heard: { '1': '1, the root', b3: '♭3', '5': '5', b7: '♭7, the rock and blues note' },
      tip: '♭7 sits two frets under the root: it leans back up into it.',
      learned: 'the ♭7, the note of rock and blues riffs',
    },
    12: {
      intro:
        'The last note of the scale: 4. Now you know all five notes of the minor pentatonic: 1, ♭3, 4, 5, ♭7.',
      question: 'Which note was that?',
      answers: { '1': '1', b3: '♭3', '4': '4', '5': '5', b7: '♭7' },
      heard: { '1': '1, the root', b3: '♭3', '4': '4', '5': '5', b7: '♭7' },
      tip: '4 sits two frets under 5: it often steps up to it.',
      learned: 'all five notes of the minor pentatonic',
    },
    13: {
      intro:
        'Add one note between 4 and 5, the blue note, written ♭5, and the pentatonic becomes the blues scale. It sounds tense and gritty, and it always wants to move.',
      question: 'Which note was that?',
      answers: { '1': '1', b3: '♭3', '4': '4', '#4': '♭5', '5': '5', b7: '♭7' },
      heard: {
        '1': '1, the root',
        b3: '♭3',
        '4': '4',
        '#4': '♭5, the blue note',
        '5': '5',
        b7: '♭7',
      },
      tip: 'The blue note never stays: listen for the note that wants to slide away.',
      learned: 'the blue note, and every note of the blues scale',
    },
    14: {
      intro:
        'Same notes as before, but now you answer on the guitar neck: tap the fret where the note is, counting from the root.',
      question: 'Where is that note? Tap its fret.',
      answers: { '1': '1', b3: '♭3', '4': '4', '#4': '♭5', '5': '5', b7: '♭7' },
      heard: {
        '1': '1, the root, at fret 0',
        b3: '♭3, 3 frets up from the root',
        '4': '4, 5 frets up from the root',
        '#4': '♭5, the blue note, 6 frets up from the root',
        '5': '5, 7 frets up from the root',
        b7: '♭7, 10 frets up from the root',
      },
      tip: 'Fret 0 is the root. Each fret up, the note gets a little higher.',
      learned: 'where each note of the blues scale sits on the guitar',
    },
    15: {
      intro:
        "You'll hear a short tune. Play along on your thickest string (string 6), one fret at a time, until a note sounds like home. Then tap that fret here.",
      question: 'Which fret of the thickest string sounds like home?',
      answers: {},
      heard: {
        '5': 'a song in A: its root is at fret 5',
        '3': 'a song in G: its root is at fret 3',
        '0': 'a song in E: its root is at fret 0, and again at fret 12',
      },
      tip: 'The app does not listen to your guitar: you play along, then tap the fret that sounded like home.',
      learned: "a song's root, and find it on your guitar",
    },
    16: {
      intro:
        'Add ♭7 to a major chord and you get a dominant 7th chord. It sounds bright like a major chord, but with a bluesy tension that wants to resolve.',
      question: 'Was that chord major, minor or dominant 7th?',
      answers: { major: 'Major', minor: 'Minor', dom7: 'Dominant 7th' },
      heard: {
        major: 'a major chord: bright and steady',
        minor: 'a minor chord: dark and sad',
        dom7: 'a dominant 7th chord: bright with a tense ♭7',
      },
      tip: 'Listen for the extra note at the top: a major chord can rest, while a dominant 7th leans forward.',
      learned: 'the tense ♭7 of a dominant 7th chord against major and minor chords',
    },
    17: {
      intro:
        "You'll hear a four-bar chord progression. Listen for whether the key is major or minor, where the minor vi chord sits, and whether the last bar comes back to I.",
      question: 'Which chord progression was that?',
      answers: {
        'I-IV-V-I': 'I–IV–V–I',
        'I-V-vi-IV': 'I–V–vi–IV',
        'i-iv-V7-i': 'i–iv–V7–i',
      },
      heard: {
        'I-IV-V-I': 'I–IV–V–I: three major chords that come home to I',
        'I-V-vi-IV': 'I–V–vi–IV: drops to the minor vi chord in bar 3 and ends on IV',
        'i-iv-V7-i': 'i–iv–V7–i: a minor key with V7 pulling back to i',
      },
      tip: 'Check the first chord (major I or minor i), then listen to bar 3: a sad vi in a major song, or a tense V7 in a minor song.',
      learned: 'the shape of I–IV–V–I, I–V–vi–IV and i–iv–V7–i by ear',
    },
  } as Readonly<Partial<Record<number, PlayText>>>,
  /** A Stage 1 wrong answer's picture: the notes on one string. */
  gapLabel: 'On the neck: the two notes are {n} frets apart',
  /** Shown before an answer's words, hidden from screen readers; the same in every language. */
  answerIcons: {
    higher: '⬆',
    lower: '⬇',
    up: '⬆',
    down: '⬇',
    upDown: '⛰',
    downUp: '⌄',
    major: '🙂',
    minor: '🙁',
  } as Readonly<Record<string, string>>,
  /** From Stage 3 on, the feedback names the note's letter in the key. */
  heardRoot: 'that was the root: {note}',
  heardNotRoot: 'that was not the root: the note {note}, in the key of {key}',
  heardDegree: 'that was {degree}: the note {note}, in the key of {key}',
  /** Level 14 answers on one string from the root: the feedback names the fret first. */
  heardFretRoot: 'fret 0 is the root: the note {note}, in the key of {key}',
  heardFret: 'fret {fret} from the root is {degree}: the note {note}, in the key of {key}',
  /** A degree answer with ♭ or ♯: the label shown first (WCAG 2.5.3), then as spoken. */
  degreeAnswerLabel: '{shown} ({spoken})',
  /** `/ear?level=n` for a level not open yet. */
  levelLocked: 'Level {n} opens once you have passed the levels before it.',
  /** Level 12's end of round, when passed: on to Practice with the scale it taught. */
  practiceNudge: 'Now play these notes on your guitar.',
  practiceLink: 'Open the A minor pentatonic in Practice',
  /** Level 15 (#263): before it, a guitar in tune. */
  tuneFirst: 'Your guitar needs to be in tune.',
  playOpenStrings: 'Play the open strings',
  tunerTip: 'From the thickest string to the thinnest: E A D G B E. Or use any tuner app.',
  /** Level 15's answers: the thickest string, a button per fret. */
  fretStripLabel: 'Your answer: a fret of the thickest string, 0 to 12',
  fretCellLabel: 'fret {fret}',
  levelKeysTab: 'Keys: Space plays again, Tab to a fret, Enter goes on.',
  findRootRight: "Right! Fret {fret}: that's {note}. The song is in {key}.",
  findRootWrong:
    'Close! You picked fret {picked} ({pickedNote}). The root was fret {fret} ({note}). Play both on your guitar and hear which one feels like home.',
  /** Passing level 15, the last: the whole path done. */
  allDone: 'You finished every level!',
  allDoneNudge: 'Take your ears to your guitar:',
  allDoneLink: 'go to Practice',
  /** A level's intro. */
  listenFirst: 'Listen first',
  example: 'Listen: {heard}.',
  playExample: 'Play',
  playExampleLabel: 'Play: {heard}',
  ready: "I'm ready",
  backToMap: 'Back to the map',
  /** The question screen. */
  levelTitle: 'Level {n} · {name}',
  questionCount: '{n} of {total}',
  questionCountLabel: 'Question {n} of {total}',
  playAgain: 'Play again',
  answersLabel: 'Your answer',
  rightLine: 'Right: {heard}.',
  wrongLine: 'Not quite: {heard}.',
  listenBoth: 'Listen to both again',
  stuck: 'This one is tricky. Want to make it a bit easier?',
  easier: 'Yes, easier',
  keepGoing: 'No, keep going',
  levelKeys: 'Keys: Space plays again, 1 to {n} answer, Enter goes on.',
  /** The end of a round. */
  roundScore: '{right} of {total} right!',
  roundDotsLabel: '{right} right first try, {wrong} not',
  passed: 'Level done! You can now hear {learned}.',
  notYet: '{right} of {total}: almost! Play another round; most people need a few.',
  nextLevel: 'Next level',
  roundAgain: 'Play again',
  /** A stage's "test me" (#264): under the stage on the map, its questions, its end. */
  testMe: 'I already know this: test me',
  /** The visible text first, then the stage (WCAG 2.5.3, label in name). */
  testMeLabel: 'I already know this: test me on stage {n}, {name}',
  testTitle: 'Test · Stage {n} · {name}',
  testPassed: 'Well done! You skipped Stage {n}.',
  testFailed: "Good try! Start from the first level of this stage: it'll be quick.",
  testFirstLevel: 'Start this stage',
  testAgain: 'Take the test again',
  /** A level the test skipped, on its card. */
  levelSkipped: 'Done · skipped by the test',
};

export type UiStrings = typeof en;

const vi: UiStrings = {
  appName: 'Luyện tai · Guitarmateur',
  brand: 'Guitarmateur',
  langLabel: 'Ngôn ngữ',
  langName: { en: 'English', vi: 'Tiếng Việt' },
  settingsLabel: 'Cài đặt',
  closeLabel: 'Đóng',
  themeLabel: 'Giao diện',
  themeName: { system: 'Theo máy', light: 'Sáng', dark: 'Tối' },
  navLabel: 'Các mục',
  navLessons: 'Lý thuyết',
  navArpeggios: 'Arpeggio',
  navLegato: 'Legato',
  navPractice: 'Luyện tập',
  navEar: 'Luyện tai',
  kicker: 'Luyện tai nghe',
  title: 'Luyện tai',
  keyName: '{tonic} {mode}',
  modeName: { major: 'trưởng', minor: 'thứ' },
  next: 'Câu tiếp',
  stripLabel: 'Trả lời bằng bậc: một dây, phím 0 là root',
  cellLabel: '{shown} ({spoken}), phím {fret}',
  spoken: {
    '1': 'bậc 1',
    b2: 'bậc 2 giáng',
    '2': 'bậc 2',
    b3: 'bậc 3 giáng',
    '3': 'bậc 3',
    '4': 'bậc 4',
    '#4': 'bậc 4 thăng hoặc bậc 5 giáng',
    '5': 'bậc 5',
    b6: 'bậc 6 giáng',
    '6': 'bậc 6',
    b7: 'bậc 7 giáng',
    '7': 'bậc 7',
  },
  footer: 'Âm thanh được tổng hợp ngay trong trình duyệt. Không theo dõi, không tải gì lên.',
  neckLabel:
    'Trên cần đàn: bậc {degree} ({note}) trong giọng {key}, tính từ root trên dây {string}',
  neckWords: { fret: 'phím {n}', string: 'dây {n}', root: 'root', target: 'nốt vừa nghe' },
  welcomeTitle: 'Luyện tai, từng bước nhỏ một',
  welcomeLines: {
    noMusic: 'Bạn không cần biết gì về nhạc. Bạn chỉ cần đôi tai, và sau này là cây đàn.',
    time: 'Mỗi cấp chỉ mất vài phút. Mỗi ngày 10 phút là đủ.',
    headphones:
      '🎧 Tai nghe hoặc loa tốt sẽ giúp nghe rõ hơn. Loa điện thoại có thể làm nốt trầm khó nghe.',
  },
  checkSound: 'Kiểm tra âm thanh',
  soundCheckQuestion: 'Bạn có nghe thấy tiếng đàn không?',
  yes: 'Có',
  no: 'Không',
  soundCheckHelp: 'Hãy tăng âm lượng. Trên iPhone, hãy tắt công tắc im lặng. Rồi thử lại.',
  tryAgain: 'Thử lại',
  levelsNoAudio:
    'Trình duyệt này không phát được âm thanh, nên chưa luyện được. Trên iPhone, hãy tắt công tắc im lặng rồi thử lại.',
  mapTitle: 'Các cấp của bạn',
  mapProgress: 'Đã xong {done} / {total} cấp',
  continue: 'Tiếp tục',
  continueLabel: 'Tiếp tục: cấp {n}, {name}',
  moreSoon: 'Các cấp tiếp theo đang được làm.',
  stageTitle: 'Chặng {n} · {name}',
  stages: {
    1: 'Nghe ra sự khác nhau',
    2: 'Cảm xúc',
    3: 'Tìm root',
    4: 'Các nốt để solo',
    5: 'Trên cây đàn của bạn',
    6: 'Hợp âm và vòng hợp âm',
  },
  levelNumber: 'Cấp {n}',
  levelState: {
    locked: 'Chưa mở',
    ready: 'Sẵn sàng',
    done: 'Xong · cao nhất {best}/{total}',
    soon: 'Sắp có',
  },
  howItWorks: 'Cấp này luyện thế nào?',
  howItWorksLabel: 'Cấp này luyện thế nào? Cấp {n}, {name}',
  levels: {
    1: { name: 'Giống hay khác?', learn: 'Nhận ra hai nốt có giống nhau không.' },
    2: { name: 'Cao hơn hay thấp hơn?', learn: 'Nghe ra nốt đi lên hay đi xuống.' },
    3: { name: 'Đi lên hay đi xuống?', learn: 'Theo được dáng đi của một giai điệu ngắn.' },
    4: { name: 'Gần hay xa?', learn: 'Cảm nhận khoảng cách giữa hai nốt.' },
    5: { name: 'Vui hay buồn?', learn: 'Nghe ra một hợp âm vui hay buồn.' },
    6: { name: 'Đã hết hay chưa?', learn: 'Nghe ra khi nào giai điệu đã về nhà.' },
    7: { name: 'Root hay không?', learn: 'Tìm nốt nghe như đã về nhà.' },
    8: { name: 'Root hay 5?', learn: 'Nốt đầu tiên có tên sau root: bậc 5.' },
    9: { name: '1, 3 hay 5: vui', learn: 'Nghe ra bậc 3, nốt làm hợp âm nghe vui.' },
    10: { name: '1, ♭3 hay 5: buồn', learn: 'Nghe ra bậc ♭3, nốt làm hợp âm nghe buồn.' },
    11: { name: 'Thêm ♭7', learn: 'Nốt làm riff nghe chất rock, chất blues.' },
    12: { name: 'Thêm 4: minor pentatonic', learn: 'Đủ năm nốt của minor pentatonic.' },
    13: { name: 'Blue note', learn: 'Bậc ♭5, nốt căng của blues scale.' },
    14: { name: 'Xem trên cần đàn', learn: 'Mỗi âm bạn đã biết nằm ở đâu trên đàn.' },
    15: {
      name: 'Tìm root trên đàn của bạn',
      learn: 'Nghe một bài, rồi tìm root của nó trên chính cây đàn của bạn.',
    },
    16: {
      name: 'Trưởng, thứ hay dominant 7?',
      learn: 'Nghe ra bậc ♭7 căng của hợp âm dominant 7.',
    },
    17: {
      name: 'Vòng hợp âm',
      learn: 'Phân biệt các vòng hợp âm 4 bar quen thuộc bằng tai.',
    },
  },
  play: {
    1: {
      intro: 'Bạn sẽ nghe hai nốt. Đó là cùng một nốt, hay hai nốt khác nhau?',
      question: 'Hai nốt đó giống hay khác nhau?',
      answers: { same: 'Giống', different: 'Khác' },
      heard: { same: 'hai nốt giống nhau', different: 'hai nốt khác nhau' },
      tip: 'Khẽ ngân theo nốt đầu tiên, rồi so sánh.',
      learned: 'hai nốt giống hay khác nhau',
    },
    2: {
      intro:
        'Bạn sẽ nghe hai nốt. Nốt thứ hai cao hơn hay thấp hơn nốt đầu? "Cao hơn" là tiếng của dây mảnh hơn, hoặc phím gần thân đàn hơn.',
      question: 'Nốt thứ hai cao hơn hay thấp hơn?',
      answers: { higher: 'Cao hơn', lower: 'Thấp hơn' },
      heard: { higher: 'nốt thứ hai cao hơn', lower: 'nốt thứ hai thấp hơn' },
      tip: 'Nhiều người nhầm "cao" với "to". Cao là thanh và mảnh, như tiếng chim; thấp là trầm, như tiếng trống lớn.',
      learned: 'nốt đi lên hay đi xuống',
    },
    3: {
      intro: 'Bạn sẽ nghe ba nốt. Giai điệu đi lên hay đi xuống?',
      question: 'Giai điệu đi lên hay đi xuống?',
      answers: { up: 'Đi lên', down: 'Đi xuống', upDown: 'Lên rồi xuống', downUp: 'Xuống rồi lên' },
      heard: {
        up: 'giai điệu đi lên',
        down: 'giai điệu đi xuống',
        upDown: 'giai điệu đi lên rồi xuống',
        downUp: 'giai điệu đi xuống rồi lên',
      },
      tip: 'Khẽ ngân theo, và cảm nhận giọng mình đi lên hay đi xuống.',
      learned: 'một giai điệu ngắn đi lên hay đi xuống',
    },
    4: {
      intro:
        'Bạn sẽ nghe hai nốt. Chúng gần nhau, hay cách xa nhau? Gần là cách 1 hoặc 2 phím; xa là một bước nhảy lớn.',
      question: 'Hai nốt đó gần nhau hay cách xa nhau?',
      answers: { close: 'Gần', far: 'Xa' },
      heard: { close: 'hai nốt gần nhau', far: 'hai nốt cách xa nhau' },
      tip: 'Khi solo, hầu hết các nốt đi sang một nốt gần bên cạnh; một bước nhảy lớn sẽ nổi bật.',
      learned: 'hai nốt cách nhau gần hay xa',
    },
    5: {
      intro: 'Bạn sẽ nghe một hợp âm: vài nốt chơi cùng lúc. Nó nghe vui hay buồn?',
      question: 'Hợp âm đó nghe vui hay buồn?',
      answers: { major: 'Vui', minor: 'Buồn' },
      heard: { major: 'hợp âm nghe vui', minor: 'hợp âm nghe buồn' },
      tip: 'Hợp âm vui nghe sáng và thoáng; hợp âm buồn nghe tối hơn, hơi nặng.',
      learned:
        'hợp âm vui hay buồn. Người chơi nhạc gọi hợp âm vui là hợp âm trưởng (major), hợp âm buồn là hợp âm thứ (minor)',
    },
    6: {
      intro:
        'Bạn sẽ nghe vài hợp âm. Nghe như đã kết thúc, như đoạn cuối một bài hát, hay như vẫn còn muốn đi tiếp?',
      question: 'Nghe đã kết thúc hay chưa?',
      answers: { finished: 'Đã hết', notFinished: 'Chưa hết' },
      heard: {
        finished: 'nghe đã kết thúc: đã về nhà',
        notFinished: 'nghe chưa kết thúc: vẫn muốn đi tiếp',
      },
      tip: 'Nghe hợp âm cuối: nó như đã về nhà nghỉ ngơi, hay như một câu hỏi?',
      learned: 'khi nào một giai điệu đã về nhà',
    },
    7: {
      intro:
        'Mỗi bài hát có một nốt nghe như ở nhà: người chơi nhạc gọi nó là root. Bạn sẽ nghe vài hợp âm, rồi một nốt. Đó có phải root không?',
      question: 'Nốt đó có phải root không?',
      answers: { '1': 'Root', notRoot: 'Không phải root' },
      heard: { '1': 'root, nốt nghe như ở nhà', notRoot: 'không phải root: nốt đó muốn đi tiếp' },
      tip: 'Nốt không phải root thì muốn đi đâu đó; còn root thì nghỉ được.',
      learned: 'root, nốt nghe như ở nhà',
    },
    8: {
      intro:
        'Sau root, nốt vững nhất gọi là bậc 5. Nó nghe chắc, nhưng chưa hẳn là nhà. Người chơi nhạc gọi root là bậc 1.',
      question: 'Nốt đó là bậc 1 (root) hay bậc 5?',
      answers: { '1': '1 (root)', '5': '5' },
      heard: { '1': 'bậc 1, root', '5': 'bậc 5, chắc nhưng chưa hẳn là nhà' },
      tip: 'Power chord, hợp âm của nhạc rock, chỉ là bậc 1 và bậc 5 chơi cùng nhau.',
      learned: 'root và bậc 5',
    },
    9: {
      intro: 'Còn nhớ hợp âm vui chứ? Nó có ba nốt: bậc 1, 3 và 5. Bậc 3 là nốt làm nó nghe vui.',
      question: 'Nốt đó là bậc 1, 3 hay 5?',
      answers: { '1': '1', '3': '3', '5': '5' },
      heard: { '1': 'bậc 1, root', '3': 'bậc 3, nốt vui', '5': 'bậc 5' },
      tip: 'Bậc 3 nằm giữa root và bậc 5: nó là nốt cho hợp âm màu sắc riêng.',
      learned: 'bậc 1, 3 và 5 của hợp âm vui',
    },
    10: {
      intro:
        'Hợp âm buồn có bậc 3 thấp hơn một phím. Người chơi nhạc gọi nó là bậc 3 giáng (flat 3), viết là ♭3. Đây là nốt làm nhạc blues nghe chất blues.',
      question: 'Đó là nốt nào?',
      answers: { '1': '1', b3: '♭3', '3': '3', '5': '5' },
      heard: { '1': 'bậc 1, root', b3: 'bậc ♭3, nốt buồn', '3': 'bậc 3, nốt vui', '5': 'bậc 5' },
      tip: '"Giáng" nghĩa là thấp hơn một phím: ♭3 thấp hơn bậc 3 một phím.',
      learned: 'bậc ♭3 làm hợp âm nghe buồn',
    },
    11: {
      intro:
        'Thêm một nốt: bậc ♭7, thấp hơn root hai phím. Đây là nốt làm riff nghe chất rock, chất blues.',
      question: 'Đó là nốt nào?',
      answers: { '1': '1', b3: '♭3', '5': '5', b7: '♭7' },
      heard: {
        '1': 'bậc 1, root',
        b3: 'bậc ♭3',
        '5': 'bậc 5',
        b7: 'bậc ♭7, nốt của rock và blues',
      },
      tip: 'Bậc ♭7 nằm dưới root hai phím: nó muốn nhích lên về root.',
      learned: 'bậc ♭7, nốt của các riff rock và blues',
    },
    12: {
      intro:
        'Nốt cuối cùng của scale: bậc 4. Giờ bạn đã biết đủ năm nốt của minor pentatonic: 1, ♭3, 4, 5, ♭7.',
      question: 'Đó là nốt nào?',
      answers: { '1': '1', b3: '♭3', '4': '4', '5': '5', b7: '♭7' },
      heard: { '1': 'bậc 1, root', b3: 'bậc ♭3', '4': 'bậc 4', '5': 'bậc 5', b7: 'bậc ♭7' },
      tip: 'Bậc 4 nằm dưới bậc 5 hai phím: nó thường bước lên bậc 5.',
      learned: 'đủ năm nốt của minor pentatonic',
    },
    13: {
      intro:
        'Thêm một nốt giữa bậc 4 và bậc 5, blue note, viết là ♭5, và pentatonic thành blues scale. Nó nghe căng và gai góc, và luôn muốn đi tiếp.',
      question: 'Đó là nốt nào?',
      answers: { '1': '1', b3: '♭3', '4': '4', '#4': '♭5', '5': '5', b7: '♭7' },
      heard: {
        '1': 'bậc 1, root',
        b3: 'bậc ♭3',
        '4': 'bậc 4',
        '#4': 'bậc ♭5, blue note',
        '5': 'bậc 5',
        b7: 'bậc ♭7',
      },
      tip: 'Blue note không bao giờ đứng yên: hãy nghe nốt muốn trượt đi.',
      learned: 'blue note, và mọi nốt của blues scale',
    },
    14: {
      intro:
        'Vẫn là những nốt cũ, nhưng giờ bạn trả lời trên cần đàn: bấm vào phím có nốt đó, đếm từ root.',
      question: 'Nốt đó ở đâu? Bấm vào phím của nó.',
      answers: { '1': '1', b3: '♭3', '4': '4', '#4': '♭5', '5': '5', b7: '♭7' },
      heard: {
        '1': 'bậc 1, root, ở phím 0',
        b3: 'bậc ♭3, cao hơn root 3 phím',
        '4': 'bậc 4, cao hơn root 5 phím',
        '#4': 'bậc ♭5, blue note, cao hơn root 6 phím',
        '5': 'bậc 5, cao hơn root 7 phím',
        b7: 'bậc ♭7, cao hơn root 10 phím',
      },
      tip: 'Phím 0 là root. Mỗi phím lên, nốt cao hơn một chút.',
      learned: 'mỗi nốt của blues scale nằm ở đâu trên đàn',
    },
    15: {
      intro:
        'Bạn sẽ nghe một giai điệu ngắn. Hãy chơi theo trên dây to nhất (dây 6), từng phím một, đến khi có một nốt nghe như về nhà. Rồi bấm vào phím đó ở đây.',
      question: 'Phím nào trên dây 6 nghe như về nhà?',
      answers: {},
      heard: {
        '5': 'một bài ở giọng A: root ở phím 5',
        '3': 'một bài ở giọng G: root ở phím 3',
        '0': 'một bài ở giọng E: root ở phím 0, và cả phím 12',
      },
      tip: 'Ứng dụng không nghe tiếng đàn của bạn: bạn tự chơi theo, rồi bấm vào phím nghe như về nhà.',
      learned: 'root của một bài, và tìm được nó trên đàn của bạn',
    },
    16: {
      intro:
        'Thêm bậc ♭7 vào hợp âm trưởng, bạn có hợp âm dominant 7. Nó vẫn sáng như hợp âm trưởng, nhưng có thêm độ căng chất blues luôn muốn resolve.',
      question: 'Hợp âm đó là trưởng, thứ hay dominant 7?',
      answers: { major: 'Trưởng', minor: 'Thứ', dom7: 'Dominant 7' },
      heard: {
        major: 'hợp âm trưởng: sáng và vững',
        minor: 'hợp âm thứ: tối và buồn',
        dom7: 'hợp âm dominant 7: sáng nhưng căng ở bậc ♭7',
      },
      tip: 'Lắng nghe nốt thêm vào: hợp âm trưởng có thể đứng yên, còn hợp âm dominant 7 muốn đi tiếp.',
      learned: 'bậc ♭7 căng của hợp âm dominant 7 so với hợp âm trưởng và thứ',
    },
    17: {
      intro:
        'Bạn sẽ nghe một vòng hợp âm 4 bar. Hãy nghe xem bài ở giọng trưởng hay thứ, hợp âm thứ vi nằm ở đâu, và bar cuối có quay về I không.',
      question: 'Đó là vòng hợp âm nào?',
      answers: {
        'I-IV-V-I': 'I–IV–V–I',
        'I-V-vi-IV': 'I–V–vi–IV',
        'i-iv-V7-i': 'i–iv–V7–i',
      },
      heard: {
        'I-IV-V-I': 'I–IV–V–I: ba hợp âm trưởng quay về I',
        'I-V-vi-IV': 'I–V–vi–IV: qua hợp âm thứ vi ở bar 3 và kết ở IV',
        'i-iv-V7-i': 'i–iv–V7–i: giọng thứ với hợp âm V7 hút về i',
      },
      tip: 'Nghe hợp âm đầu tiên (I trưởng hay i thứ), rồi nghe bar 3: hợp âm vi buồn trong bài trưởng, hay V7 căng trong bài thứ.',
      learned: 'nhận diện các vòng hợp âm I–IV–V–I, I–V–vi–IV và i–iv–V7–i bằng tai',
    },
  },
  gapLabel: 'Trên cần đàn: hai nốt cách nhau {n} phím',
  answerIcons: {
    higher: '⬆',
    lower: '⬇',
    up: '⬆',
    down: '⬇',
    upDown: '⛰',
    downUp: '⌄',
    major: '🙂',
    minor: '🙁',
  },
  heardRoot: 'đó là root: {note}',
  heardNotRoot: 'đó không phải root: nốt {note}, trong giọng {key}',
  heardDegree: 'đó là bậc {degree}: nốt {note}, trong giọng {key}',
  heardFretRoot: 'phím 0 là root: nốt {note}, trong giọng {key}',
  heardFret: 'phím {fret} tính từ root là bậc {degree}: nốt {note}, trong giọng {key}',
  degreeAnswerLabel: '{shown} ({spoken})',
  levelLocked: 'Cấp {n} sẽ mở khi bạn đã qua các cấp trước nó.',
  practiceNudge: 'Giờ hãy chơi các nốt này trên đàn của bạn.',
  practiceLink: 'Mở A minor pentatonic trong Luyện tập',
  tuneFirst: 'Đàn của bạn cần được lên dây đúng.',
  playOpenStrings: 'Nghe các dây buông',
  tunerTip: 'Từ dây to nhất đến dây mảnh nhất: E A D G B E. Hoặc dùng bất kỳ ứng dụng lên dây nào.',
  fretStripLabel: 'Câu trả lời: một phím trên dây 6, từ 0 đến 12',
  fretCellLabel: 'phím {fret}',
  levelKeysTab: 'Phím tắt: Space để nghe lại, Tab để chọn phím, Enter để đi tiếp.',
  findRootRight: 'Đúng! Phím {fret}: đó là {note}. Bài này ở giọng {key}.',
  findRootWrong:
    'Gần rồi! Bạn chọn phím {picked} ({pickedNote}). Root là phím {fret} ({note}). Hãy chơi cả hai trên đàn và nghe xem nốt nào nghe như về nhà.',
  allDone: 'Bạn đã xong mọi cấp!',
  allDoneNudge: 'Giờ mang đôi tai đó lên đàn:',
  allDoneLink: 'sang Luyện tập',
  listenFirst: 'Nghe trước đã',
  example: 'Nghe này: {heard}.',
  playExample: 'Nghe',
  playExampleLabel: 'Nghe: {heard}',
  ready: 'Tôi sẵn sàng',
  backToMap: 'Về bản đồ',
  levelTitle: 'Cấp {n} · {name}',
  questionCount: '{n}/{total}',
  questionCountLabel: 'Câu {n} trên {total}',
  playAgain: 'Nghe lại',
  answersLabel: 'Câu trả lời của bạn',
  rightLine: 'Đúng: {heard}.',
  wrongLine: 'Chưa đúng: {heard}.',
  listenBoth: 'Nghe lại cả hai',
  stuck: 'Câu này khó đấy. Bạn có muốn dễ hơn một chút không?',
  easier: 'Có, dễ hơn',
  keepGoing: 'Không, cứ tiếp tục',
  levelKeys: 'Phím tắt: Space để nghe lại, 1 đến {n} để trả lời, Enter để đi tiếp.',
  roundScore: 'Đúng {right}/{total} câu!',
  roundDotsLabel: '{right} câu đúng ngay lần đầu, {wrong} câu chưa',
  passed: 'Xong cấp này! Giờ bạn đã nghe ra {learned}.',
  notYet: '{right}/{total}: gần được rồi! Chơi thêm một lượt nữa; hầu hết mọi người cần vài lượt.',
  nextLevel: 'Cấp tiếp theo',
  roundAgain: 'Chơi lại',
  testMe: 'Tôi biết phần này rồi: kiểm tra tôi',
  testMeLabel: 'Tôi biết phần này rồi: kiểm tra tôi, chặng {n}, {name}',
  testTitle: 'Kiểm tra · Chặng {n} · {name}',
  testPassed: 'Giỏi lắm! Bạn đã bỏ qua chặng {n}.',
  testFailed: 'Cố gắng tốt! Hãy bắt đầu từ cấp đầu tiên của chặng này: sẽ nhanh thôi.',
  testFirstLevel: 'Bắt đầu chặng này',
  testAgain: 'Làm lại bài kiểm tra',
  levelSkipped: 'Xong · bỏ qua nhờ bài kiểm tra',
};

export const UI: Readonly<Record<Lang, UiStrings>> = { en, vi };
