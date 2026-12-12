/**
 * Pure reference entries for `/theory/concepts`.
 * Every entry has a stable URL-safe `id` (shared between EN and VI as `#<id>`),
 * a topic group, optional K-codes from `docs/theory-knowledge`, and EN/VI copy.
 */
import type { Lang } from '../i18n';
import type { ConceptId } from './types';

export type ConceptGroupId =
  | 'fretboard'
  | 'rhythm'
  | 'scalesIntervals'
  | 'chords'
  | 'keysHarmony'
  | 'leadTechnique';

export const CONCEPT_GROUPS: readonly ConceptGroupId[] = [
  'fretboard',
  'rhythm',
  'scalesIntervals',
  'chords',
  'keysHarmony',
  'leadTechnique',
];

export interface ConceptEntryCopy {
  readonly name: string;
  readonly definition: string;
  readonly example: string;
}

export interface ConceptEntry {
  readonly id: string;
  readonly group: ConceptGroupId;
  readonly concepts?: readonly ConceptId[];
  readonly copy: Readonly<Record<Lang, ConceptEntryCopy>>;
}

export const CONCEPT_GLOSSARY: readonly ConceptEntry[] = [
  // --- Fretboard ---
  {
    id: 'note',
    group: 'fretboard',
    concepts: ['K0.5'],
    copy: {
      en: {
        name: 'Note',
        definition: 'A single musical pitch named with one of the seven letters A–G (plus ♯ or ♭).',
        example: 'Pluck open string 6 for E, or press fret 3 on string 6 for G.',
      },
      vi: {
        name: 'Nốt',
        definition: 'Một cao độ đơn lẻ được gọi tên bằng bảy chữ cái A–G (kèm ♯ hoặc ♭ nếu có).',
        example: 'Gảy dây 6 buông là nốt E, bấm phím 3 dây 6 là nốt G.',
      },
    },
  },
  {
    id: 'standard-tuning',
    group: 'fretboard',
    concepts: ['K0.1'],
    copy: {
      en: {
        name: 'Standard tuning (E–A–D–G–B–E)',
        definition: 'The standard open-string pitches from thickest string (6) to thinnest string (1).',
        example: 'Match strings 6 → 1 to an external tuner: E2, A2, D3, G3, B3, E4.',
      },
      vi: {
        name: 'Lên dây chuẩn (E–A–D–G–B–E)',
        definition: 'Cao độ chuẩn của sáu dây buông từ dây dày nhất (6) tới dây mỏng nhất (1).',
        example: 'So dây 6 → 1 với tuner ngoài: E2, A2, D3, G3, B3, E4.',
      },
    },
  },
  {
    id: 'open-string',
    group: 'fretboard',
    concepts: ['K0.1', 'K0.3'],
    copy: {
      en: {
        name: 'Open string',
        definition: 'A string played without pressing any fret (written 0 in tab and shown as a dot at the nut).',
        example: 'In Em, strings 6, 3, 2 and 1 ring as open strings.',
      },
      vi: {
        name: 'Dây buông',
        definition: 'Dây đàn được gảy mà không bấm phím nào (ghi số 0 trong tab và vẽ chấm ngay tại nut).',
        example: 'Ở hợp âm Em, các dây 6, 3, 2 và 1 vang dưới dạng dây buông.',
      },
    },
  },
  {
    id: 'muted-mark',
    group: 'fretboard',
    concepts: ['K0.3', 'K4.5'],
    copy: {
      en: {
        name: 'Muted string mark (×)',
        definition: 'An × at the nut of a chord diagram meaning do not strum or pick that string.',
        example: 'Am shows × on string 6, so start strumming from open string 5.',
      },
      vi: {
        name: 'Dấu bỏ dây (×)',
        definition: 'Ký hiệu × ở nut trên sơ đồ hợp âm, báo hiệu không quạt hoặc gảy dây đó.',
        example: 'Hợp âm Am có × ở dây 6, nên bạn bắt đầu quạt từ dây 5 buông.',
      },
    },
  },
  {
    id: 'tab',
    group: 'fretboard',
    concepts: ['K0.3'],
    copy: {
      en: {
        name: 'Tab (tablature)',
        definition: 'Six horizontal lines representing strings 1 (top) to 6 (bottom), with numbers showing which fret to press.',
        example: 'A 5 on the bottom line means fret 5 on string 6 (A); 0 means play the string open.',
      },
      vi: {
        name: 'Tab',
        definition: 'Sáu đường ngang đại diện cho dây 1 (trên cùng) đến dây 6 (dưới cùng), con số trên đường chỉ phím cần bấm.',
        example: 'Số 5 ở dòng dưới cùng là bấm phím 5 dây 6 (A); số 0 là gảy dây buông.',
      },
    },
  },
  {
    id: 'semitone',
    group: 'fretboard',
    concepts: ['K0.2'],
    copy: {
      en: {
        name: 'Semitone and whole step',
        definition: 'One fret on the same string is one semitone (half step); two frets make one whole step.',
        example: 'E to F (frets 0–1 on string 6) is one semitone; F to G (frets 1–3) is one whole step.',
      },
      vi: {
        name: 'Nửa cung và một cung',
        definition: 'Một phím trên cùng một dây là nửa cung; hai phím là một cung.',
        example: 'E lên F (phím 0–1 dây 6) là nửa cung; F lên G (phím 1–3) là một cung.',
      },
    },
  },
  {
    id: 'enharmonic',
    group: 'fretboard',
    concepts: ['K0.5', 'K2.2'],
    copy: {
      en: {
        name: 'Enharmonic notes (two names, one fret)',
        definition: 'Two spellings for the exact same pitch/fret; the key decides which letter to use.',
        example: 'B♭ and A♯ share the same fret; F major uses B♭ (F–G–A–B♭–C–D–E) so every letter A–G appears once.',
      },
      vi: {
        name: 'Enharmonic (hai tên, một phím)',
        definition: 'Hai cách gọi cho cùng một cao độ/phím đàn; giọng đang dùng quyết định chọn chữ cái nào.',
        example: 'B♭ và A♯ nằm cùng một phím; giọng F trưởng chọn B♭ (F–G–A–B♭–C–D–E) để mỗi chữ A–G xuất hiện một lần.',
      },
    },
  },
  {
    id: 'double-accidental',
    group: 'fretboard',
    concepts: ['K2.5'],
    copy: {
      en: {
        name: 'Double sharp (𝄪) and double flat (𝄫)',
        definition: 'Raises (𝄪) or lowers (𝄫) a note by two semitones so a chord or scale keeps the right letter name.',
        example: 'C°7 (1 ♭3 ♭5 𝄫7) is spelled C–E♭–G♭–B𝄫 rather than A, because the 7th of C must be a kind of B.',
      },
      vi: {
        name: 'Thăng kép (𝄪) và giáng kép (𝄫)',
        definition: 'Nâng (𝄪) hoặc hạ (𝄫) một nốt hai nửa cung để hợp âm hay scale giữ đúng chữ cái của bậc.',
        example: 'C°7 (1 ♭3 ♭5 𝄫7) viết là C–E♭–G♭–B𝄫 thay vì A, vì bậc 7 của C phải mang chữ B.',
      },
    },
  },

  // --- Rhythm ---
  {
    id: 'bpm',
    group: 'rhythm',
    concepts: ['K1.1'],
    copy: {
      en: {
        name: 'BPM (beats per minute)',
        definition: 'The unit of tempo measuring how many beats fit in one minute.',
        example: '60 BPM is one beat every second; 80 BPM is 80 beats per minute.',
      },
      vi: {
        name: 'BPM (nhịp mỗi phút)',
        definition: 'Đơn vị đo tempo cho biết có bao nhiêu phách trong một phút.',
        example: '60 BPM là mỗi giây một phách; 80 BPM là 80 phách trong một phút.',
      },
    },
  },
  {
    id: 'strong-beat',
    group: 'rhythm',
    concepts: ['K1.1', 'K8.3'],
    copy: {
      en: {
        name: 'Strong beat',
        definition: 'Beat 1 of a bar (and beat 3 in 4/4, though lighter than 1): where chords most often change and melody notes carry weight.',
        example: 'Count “ONE two THREE four” in 4/4, or “ONE two three” in 3/4.',
      },
      vi: {
        name: 'Phách mạnh',
        definition: 'Phách 1 của bar (và phách 3 trong 4/4 nhưng nhẹ hơn phách 1): nơi hợp âm hay đổi và nốt giai điệu có trọng tâm.',
        example: 'Đếm “MỘT hai BA bốn” trong 4/4, hoặc “MỘT hai ba” trong 3/4.',
      },
    },
  },
  {
    id: 'time-signature',
    group: 'rhythm',
    concepts: ['K1.1', 'K1.6'],
    copy: {
      en: {
        name: 'Time signature (4/4, 3/4)',
        definition: 'Top number = beats per bar; bottom number (4) = a quarter note gets one beat.',
        example: '4/4 counts 1–2–3–4 per bar; 3/4 (waltz) counts 1–2–3 (STRONG–weak–weak).',
      },
      vi: {
        name: 'Time signature (4/4, 3/4)',
        definition: 'Số trên = số phách mỗi bar; số dưới (4) = nốt đen làm đơn vị một phách.',
        example: '4/4 đếm 1–2–3–4 mỗi bar; 3/4 (waltz) đếm 1–2–3 (MẠNH–nhẹ–nhẹ).',
      },
    },
  },
  {
    id: 'note-values',
    group: 'rhythm',
    concepts: ['K1.2'],
    copy: {
      en: {
        name: 'Note values (whole, half, quarter, eighth)',
        definition: 'How long a note rings in 4/4: whole = 4 beats, half = 2, quarter = 1, eighth = ½ beat (distinct from when you pick it).',
        example: 'In “1 and 2 and 3 and 4 and”, two eighth notes fit evenly inside one quarter-note beat.',
      },
      vi: {
        name: 'Độ dài nốt (tròn, trắng, đen, móc đơn)',
        definition: 'Thời gian nốt ngân trong 4/4: tròn = 4 phách, trắng = 2, đen = 1, móc đơn = ½ phách (khác với thời điểm tay gảy).',
        example: 'Trong “1 và 2 và 3 và 4 và”, hai nốt móc đơn chia đều một phách nốt đen.',
      },
    },
  },
  {
    id: 'rest',
    group: 'rhythm',
    concepts: ['K1.2'],
    copy: {
      en: {
        name: 'Rest',
        definition: 'Timed silence where the guitar stops ringing while the beat count continues.',
        example: 'In “A–C–D, rest”, stop the strings on beat 4 and keep counting “four” before beat 1.',
      },
      vi: {
        name: 'Dấu lặng',
        definition: 'Khoảng im tiếng có độ dài chính xác trong khi bạn vẫn đếm nhịp.',
        example: 'Trong câu “A–C–D, nghỉ”, ngắt dây ở phách 4 và vẫn đếm “bốn” trước khi vào lại phách 1.',
      },
    },
  },
  {
    id: 'tie',
    group: 'rhythm',
    concepts: ['K1.2'],
    copy: {
      en: {
        name: 'Tie',
        definition: 'Joins two notes of the same pitch across a beat or bar line: pick only the first note and let it ring through the second.',
        example: 'Pick D on beat 4 and let it ring across the bar line through beat 1 without picking again.',
      },
      vi: {
        name: 'Dấu nối (tie)',
        definition: 'Nối hai nốt cùng cao độ qua phách hoặc vạch bar: chỉ gảy nốt đầu và để dây ngân sang nốt sau.',
        example: 'Gảy D ở phách 4 và để ngân qua vạch bar sang phách 1 mà tay không gảy thêm.',
      },
    },
  },
  {
    id: 'syncopation',
    group: 'rhythm',
    concepts: ['K1.3', 'K1.4'],
    copy: {
      en: {
        name: 'Syncopation (offbeat)',
        definition: 'Placing a note or accent between the numbered beats (on an “and”) rather than on the beat.',
        example: 'Start A–C–D on the “and” of beat 1 and play each note on an “and” while tapping your foot on 1–2–3–4.',
      },
      vi: {
        name: 'Syncopation (offbeat)',
        definition: 'Đặt nốt hoặc trọng âm vào giữa các phách (tiếng “và”) thay vì rơi đúng vào số đếm.',
        example: 'Vào A–C–D từ tiếng “và” sau phách 1 trong khi chân vẫn gõ đều 1–2–3–4.',
      },
    },
  },
  {
    id: 'strum-counting',
    group: 'rhythm',
    concepts: ['K1.3', 'K1.4'],
    copy: {
      en: {
        name: 'Strum-pattern counting (D-D-D-DU)',
        definition: 'Your hand swings down on numbers and up on “and”; dashes (-) mean your hand passes over without touching while the chord rings.',
        example: 'Under “1 and 2 and 3 and 4 and”, D-D-D-DU hits down on 1, 2, 3, 4 and up only on the last “and”.',
      },
      vi: {
        name: 'Đếm mẫu quạt (D-D-D-DU)',
        definition: 'Tay vung xuống ở số đếm và lên ở “và”; dấu gạch (-) nghĩa là tay đi qua không chạm dây trong lúc hợp âm vẫn ngân.',
        example: 'Dưới “1 và 2 và 3 và 4 và”, D-D-D-DU đánh xuống ở 1, 2, 3, 4 và lên ở “và” cuối.',
      },
    },
  },
  {
    id: 'pickup',
    group: 'rhythm',
    concepts: ['K1.6'],
    copy: {
      en: {
        name: 'Pickup',
        definition: 'One or more melody notes before the first full bar’s beat 1; count them into beat 1.',
        example: 'Happy Birthday in 3/4 starts on beat 3 (“Hap-py”) before the first chord lands on “birth-” (beat 1).',
      },
      vi: {
        name: 'Ô lấy đà (pickup)',
        definition: 'Một hoặc vài nốt giai điệu vang trước phách 1 của bar đầy đủ đầu tiên; đếm chúng dẫn vào phách 1.',
        example: 'Happy Birthday ở 3/4 bắt đầu trước phách 1 trước khi hợp âm đầu rơi vào phách 1.',
      },
    },
  },

  // --- Scales & Intervals ---
  {
    id: 'interval',
    group: 'scalesIntervals',
    concepts: ['K2.3'],
    copy: {
      en: {
        name: 'Intervals (unison to octave)',
        definition:
          'Distance between two notes in semitones: unison 1 (0), m2 ♭2 (1), M2 2 (2), m3 ♭3 (3), M3 3 (4), P4 4 (5), tritone ♯4/♭5 (6), P5 5 (7), m6 ♭6 (8), M6 6 (9), m7 ♭7 (10), M7 7 (11), octave 8 (12).',
        example: 'C → E is a major 3rd (4 semitones); C → E♭ is a minor 3rd (3 semitones); A → E is a perfect 5th (7 semitones).',
      },
      vi: {
        name: 'Bảng quãng (đồng âm đến quãng 8)',
        definition:
          'Khoảng cách nửa cung: đồng âm 1 (0), 2 thứ ♭2 (1), 2 trưởng 2 (2), 3 thứ ♭3 (3), 3 trưởng 3 (4), 4 đúng 4 (5), 4 tăng/5 giảm ♯4/♭5 (6), 5 đúng 5 (7), 6 thứ ♭6 (8), 6 trưởng 6 (9), 7 thứ ♭7 (10), 7 trưởng 7 (11), quãng 8 (12).',
        example: 'C → E là quãng 3 trưởng (4 nửa cung); C → E♭ là quãng 3 thứ (3 nửa cung); A → E là quãng 5 đúng (7 nửa cung).',
      },
    },
  },
  {
    id: 'scale-degree',
    group: 'scalesIntervals',
    concepts: ['K2.1', 'K5.3'],
    copy: {
      en: {
        name: 'Scale degree (degree of the key)',
        definition: 'A note’s number measured from the key’s tonic (1–7).',
        example: 'In the key of G major (G–A–B–C–D–E–F♯), G is degree 1, C is degree 4 and D is degree 5.',
      },
      vi: {
        name: 'Bậc của giọng (scale degree)',
        definition: 'Số thứ tự của nốt tính từ tonic (âm chủ) của giọng đang chơi (1–7).',
        example: 'Trong giọng G trưởng (G–A–B–C–D–E–F♯), G là bậc 1, C là bậc 4 và D là bậc 5.',
      },
    },
  },
  {
    id: 'key-signature',
    group: 'scalesIntervals',
    concepts: ['K2.2'],
    copy: {
      en: {
        name: 'Key signature',
        definition: 'The set of sharps (F C G D A E B) or flats (B E A D G C F) needed to spell a major scale with one of each letter A–G.',
        example: 'G major has 1 sharp (F♯); F major has 1 flat (B♭); C major has none.',
      },
      vi: {
        name: 'Key signature (bộ dấu hóa của giọng)',
        definition: 'Tập hợp dấu thăng (F C G D A E B) hoặc dấu giáng (B E A D G C F) để major scale có đủ bảy chữ A–G.',
        example: 'Giọng G trưởng có 1 dấu thăng (F♯); F trưởng có 1 dấu giáng (B♭); C trưởng không có dấu.',
      },
    },
  },
  {
    id: 'harmonic-minor',
    group: 'scalesIntervals',
    concepts: ['K2.7', 'K5.6'],
    copy: {
      en: {
        name: 'Harmonic minor',
        definition: 'A minor scale with degree 7 raised one semitone so the V chord becomes major (or V7) and pulls hard into i.',
        example: 'A harmonic minor raises G to G♯, giving E (or E7) → Am.',
      },
      vi: {
        name: 'Harmonic minor',
        definition: 'Minor scale nâng bậc 7 lên nửa cung để hợp âm V thành trưởng (hoặc V7) và kéo mạnh về i.',
        example: 'A harmonic minor nâng G thành G♯, tạo cặp E (hoặc E7) → Am.',
      },
    },
  },
  {
    id: 'blues-scale',
    group: 'scalesIntervals',
    concepts: ['K3.1', 'K3.2', 'K6.1'],
    copy: {
      en: {
        name: 'Minor blues vs major blues scale',
        definition: 'Minor blues adds ♭5 to minor pentatonic (1 ♭3 4 ♭5 5 ♭7); major blues adds ♭3 to major pentatonic (1 2 ♭3 3 5 6).',
        example: 'On root A: A minor blues is A–C–D–E♭–E–G; A major blues is A–B–C–C♯–E–F♯.',
      },
      vi: {
        name: 'Minor blues và major blues scale',
        definition: 'Minor blues thêm ♭5 vào minor pentatonic (1 ♭3 4 ♭5 5 ♭7); major blues thêm ♭3 vào major pentatonic (1 2 ♭3 3 5 6).',
        example: 'Trên root A: A minor blues gồm A–C–D–E♭–E–G; A major blues gồm A–B–C–C♯–E–F♯.',
      },
    },
  },

  // --- Chords ---
  {
    id: 'triad',
    group: 'chords',
    concepts: ['K4.1'],
    copy: {
      en: {
        name: 'Triad (major, minor, augmented)',
        definition: 'A three-note chord stacked in 3rds: major (1 3 5), minor (1 ♭3 5), augmented (1 3 ♯5).',
        example: 'C = C–E–G; Cm = C–E♭–G; C+ = C–E–G♯.',
      },
      vi: {
        name: 'Triad (trưởng, thứ, tăng)',
        definition: 'Hợp âm ba nốt xếp chồng quãng 3: trưởng (1 3 5), thứ (1 ♭3 5), tăng (1 3 ♯5).',
        example: 'C = C–E–G; Cm = C–E♭–G; C+ = C–E–G♯.',
      },
    },
  },
  {
    id: 'sus-chord',
    group: 'chords',
    concepts: ['K4.1'],
    copy: {
      en: {
        name: 'Sus chords (sus2, sus4)',
        definition: 'Replaces the 3rd of a triad with the 2nd (sus2: 1 2 5) or 4th (sus4: 1 4 5), leaving it neither major nor minor.',
        example: 'Csus4 is C–F–G (1 4 5) and Csus2 is C–D–G (1 2 5); both often resolve back to C (C–E–G).',
      },
      vi: {
        name: 'Hợp âm sus (sus2, sus4)',
        definition: 'Thay bậc 3 của triad bằng bậc 2 (sus2: 1 2 5) hoặc bậc 4 (sus4: 1 4 5), nghe lửng vì không trưởng không thứ.',
        example: 'Csus4 là C–F–G (1 4 5), Csus2 là C–D–G (1 2 5); cả hai thường mở về C (C–E–G).',
      },
    },
  },
  {
    id: 'diminished-chord',
    group: 'chords',
    concepts: ['K4.1', 'K5.2'],
    copy: {
      en: {
        name: 'Diminished triad (°)',
        definition: 'A triad with both a minor 3rd and a diminished 5th (1 ♭3 ♭5), built naturally on degree 7 of a major scale.',
        example: 'C° is C–E♭–G♭; in C major, vii° is B° (B–D–F).',
      },
      vi: {
        name: 'Hợp âm giảm (°)',
        definition: 'Triad có cả bậc ♭3 lẫn ♭5 (1 ♭3 ♭5), xuất hiện tự nhiên ở bậc 7 của major scale.',
        example: 'C° gồm C–E♭–G♭; trong giọng C trưởng, vii° là B° (B–D–F).',
      },
    },
  },
  {
    id: 'seventh-chord',
    group: 'chords',
    concepts: ['K4.3'],
    copy: {
      en: {
        name: 'Seventh chords (7, maj7, m7)',
        definition: 'Four-note chords defined by their 3rd and 7th: dominant 7 has 3 + ♭7, major 7 has 3 + 7, minor 7 has ♭3 + ♭7.',
        example: 'C7 = C–E–G–B♭ (3 is E, ♭7 is B♭); Cmaj7 = C–E–G–B (3 is E, 7 is B); Cm7 = C–E♭–G–B♭ (♭3 is E♭, ♭7 is B♭).',
      },
      vi: {
        name: 'Hợp âm 7 (7, maj7, m7)',
        definition: 'Hợp âm bốn nốt phân biệt qua bậc 3 và bậc 7: dominant 7 có 3 + ♭7, maj7 có 3 + 7, m7 có ♭3 + ♭7.',
        example: 'C7 = C–E–G–B♭ (3 là E, ♭7 là B♭); Cmaj7 = C–E–G–B (3 là E, 7 là B); Cm7 = C–E♭–G–B♭ (♭3 là E♭, ♭7 là B♭).',
      },
    },
  },
  {
    id: 'chord-degree',
    group: 'chords',
    concepts: ['K4.1', 'K7.2'],
    copy: {
      en: {
        name: 'Chord degree (degree of the chord)',
        definition: 'A note’s number measured from the root of the sounding chord, rather than from the key’s tonic.',
        example: 'Over a C chord in the key of G, the note G is degree 5 of the C chord (while it is degree 1 of the key of G).',
      },
      vi: {
        name: 'Bậc của hợp âm (chord degree)',
        definition: 'Số thứ tự của nốt tính từ root của hợp âm đang vang, thay vì tính từ tonic của giọng.',
        example: 'Trên hợp âm C trong giọng G, nốt G là bậc 5 của hợp âm C (dù là bậc 1 của giọng G).',
      },
    },
  },
  {
    id: 'chord-tone',
    group: 'chords',
    concepts: ['K4.1', 'K7.2', 'K8.3'],
    copy: {
      en: {
        name: 'Chord tone',
        definition: 'Any note belonging to the chord currently playing (its 1, 3/♭3, 5, or 7/♭7).',
        example: 'Over C (C–E–G), G is a chord tone (its 5th); landing on it at the change makes the C chord audible.',
      },
      vi: {
        name: 'Nốt của hợp âm (chord tone)',
        definition: 'Bất kỳ nốt nào nằm trong hợp âm đang vang (bậc 1, 3/♭3, 5, hoặc 7/♭7 của hợp âm đó).',
        example: 'Trên hợp âm C (C–E–G), nốt G là một chord tone (bậc 5 của C); đáp vào nó khi đổi hợp âm sẽ nghe rõ hợp âm C.',
      },
    },
  },
  {
    id: 'barre',
    group: 'chords',
    concepts: ['K4.6'],
    copy: {
      en: {
        name: 'Barre chord',
        definition: 'A movable chord where your index finger lays across the strings like a capo, using E or A shapes.',
        example: 'E-shape at fret 1 is F (root on string 6); A-shape at fret 1 is B♭ (root on string 5).',
      },
      vi: {
        name: 'Hợp âm chặn (barre chord)',
        definition: 'Thế bấm di động dùng ngón trỏ chặn ngang các dây như capo, trượt theo shape E (dây 6) hoặc shape A (dây 5).',
        example: 'Shape E ở phím 1 là F; shape A ở phím 1 là B♭.',
      },
    },
  },
  {
    id: 'power-chord',
    group: 'chords',
    concepts: ['K4.2'],
    copy: {
      en: {
        name: 'Power chord (5 chord)',
        definition: 'Root + perfect 5th (1–5, optionally + octave 8) with no 3rd, so it is neither major nor minor.',
        example: 'A5 = A (string 6, fret 5) + E (string 5, fret 7).',
      },
      vi: {
        name: 'Power chord (hợp âm 5)',
        definition: 'Chỉ gồm root và quãng 5 đúng (1–5, có thể thêm quãng 8), không có bậc 3 nên không trưởng không thứ.',
        example: 'A5 = A (dây 6, phím 5) + E (dây 5, phím 7).',
      },
    },
  },
  {
    id: 'inversion',
    group: 'chords',
    concepts: ['K4.7'],
    copy: {
      en: {
        name: 'Inversion (and slash chord)',
        definition:
          'Voicing a chord with a chord tone other than the root as its lowest note: 3rd on the bottom is inversion 1, 5th is inversion 2 (and 7th is inversion 3). Written as a slash chord X/Y (chord X over bass Y).',
        example:
          'C = C–E–G (root position); C/E = E–G–C (inversion 1, 3rd on the bottom); C/G = G–C–E (inversion 2, 5th on the bottom).',
      },
      vi: {
        name: 'Inversion (và slash chord)',
        definition:
          'Xếp hợp âm với một nốt khác của hợp âm (không phải root) nằm trầm nhất: bậc 3 ở dưới cùng là inversion 1, bậc 5 là inversion 2 (và bậc 7 là inversion 3). Ký hiệu bằng slash chord X/Y (hợp âm X với Y ở bass).',
        example:
          'C = C–E–G (thế root); C/E = E–G–C (inversion 1, bậc 3 ở dưới cùng); C/G = G–C–E (inversion 2, bậc 5 ở dưới cùng).',
      },
    },
  },

  // --- Keys & Harmony ---
  {
    id: 'root',
    group: 'keysHarmony',
    concepts: ['K5.1'],
    copy: {
      en: {
        name: 'Root (of a chord vs of a key)',
        definition: 'The base note a chord is built on (E for both E and Em), or the resting note (tonic) of the whole key.',
        example: 'In G–C–D–G, each chord has its own root (G, C, D), while G stays the tonic of the key.',
      },
      vi: {
        name: 'Root (của hợp âm và của giọng)',
        definition: 'Nốt nền để dựng một hợp âm (E và Em đều có root là E), hoặc nốt về nghỉ (tonic) của cả bài.',
        example: 'Trong vòng G–C–D–G, mỗi hợp âm có root riêng (G, C, D), còn G là tonic của cả giọng.',
      },
    },
  },
  {
    id: 'roman-numerals',
    group: 'keysHarmony',
    concepts: ['K5.3'],
    copy: {
      en: {
        name: 'Roman numerals (I, IV, V, vi)',
        definition: 'Name chords by key degree so a progression moves to any key: uppercase = major, lowercase = minor, ° = diminished.',
        example: 'I–V–vi–IV is G–D–Em–C in G major, or C–G–Am–F in C major.',
      },
      vi: {
        name: 'Số La Mã (I, IV, V, vi)',
        definition: 'Gọi hợp âm theo bậc của giọng để đổi giọng dễ dàng: chữ hoa = trưởng, chữ thường = thứ, ° = giảm.',
        example: 'I–V–vi–IV là G–D–Em–C ở giọng G, hoặc C–G–Am–F ở giọng C.',
      },
    },
  },
  {
    id: 'relative-minor',
    group: 'keysHarmony',
    concepts: ['K2.8', 'K5.6'],
    copy: {
      en: {
        name: 'Relative minor / major',
        definition: 'A major key and the minor key starting on its 6th degree (3 semitones lower) share the exact same seven notes.',
        example: 'C major and A minor share A–B–C–D–E–F–G; G major and E minor share G–A–B–C–D–E–F♯.',
      },
      vi: {
        name: 'Relative minor / major (giọng song song)',
        definition: 'Giọng trưởng và giọng thứ bắt đầu từ bậc 6 (thấp hơn 3 nửa cung) dùng chung đúng bảy nốt.',
        example: 'C trưởng và A thứ dùng chung A–B–C–D–E–F–G; G trưởng và E thứ dùng chung G–A–B–C–D–E–F♯.',
      },
    },
  },
  {
    id: 'leading-tone',
    group: 'keysHarmony',
    concepts: ['K5.5', 'K5.6'],
    copy: {
      en: {
        name: 'Leading tone',
        definition: 'A note one semitone below a target note that pulls strongly upward into it.',
        example: 'G♯ → A in E → Am (A minor), or D♯ → E in B7 → Em (G major).',
      },
      vi: {
        name: 'Nốt dẫn (leading tone)',
        definition: 'Nốt nằm thấp hơn nốt đích đúng nửa cung và tạo lực hút đi lên nốt đích đó.',
        example: 'G♯ → A trong E → Am (A thứ), hoặc D♯ → E trong B7 → Em (giọng G).',
      },
    },
  },
  {
    id: 'harmonic-tension',
    group: 'keysHarmony',
    concepts: ['K5.5', 'K6.2'],
    copy: {
      en: {
        name: 'Harmonic tension',
        definition: 'A restless sound created by intervals or notes outside the chord (such as ♭7 → 3 in V7 → I or ♭3 over a major/dom7 chord) that wants to resolve.',
        example: 'Playing C (♭3) over A7 (which has C♯), or hearing D7 pull into G.',
      },
      vi: {
        name: 'Harmonic tension (sức căng hòa âm)',
        definition: 'Cảm giác bồn chồn muốn giải tỏa, tạo ra bởi V7 → I hoặc khi nốt như ♭3 cọ vào bậc 3 trưởng của hợp âm.',
        example: 'Gảy C (♭3) trên nền A7 (có C♯), hoặc nghe D7 kéo về G.',
      },
    },
  },
  {
    id: 'modal-interchange',
    group: 'keysHarmony',
    concepts: ['K8.5'],
    copy: {
      en: {
        name: 'Modal interchange (borrowed chords)',
        definition: 'Borrowing a chord from the parallel minor key (same tonic) to add rock grit or wistful colour.',
        example: 'In G major, ♭VII (F) and iv (Cm) are borrowed from G minor (in C major: B♭ and Fm).',
      },
      vi: {
        name: 'Modal interchange (mượn hợp âm cùng tonic)',
        definition: 'Mượn hợp âm từ giọng thứ cùng tonic để thêm màu rock hoặc hoài niệm.',
        example: 'Trong giọng G trưởng, ♭VII (F) và iv (Cm) mượn từ G thứ (ở giọng C là B♭ và Fm).',
      },
    },
  },
  {
    id: 'secondary-dominant',
    group: 'keysHarmony',
    concepts: ['K5.5', 'K8.5'],
    copy: {
      en: {
        name: 'Secondary dominant',
        definition: 'A dominant 7 chord that acts as V7 of another chord in the key (written V/x) rather than of I.',
        example: 'In G major, B7 aims at Em (V/vi); in C major, D7 aims at G (V/V).',
      },
      vi: {
        name: 'Secondary dominant',
        definition: 'Hợp âm dominant 7 đóng vai V7 dẫn tạm vào một hợp âm khác trong giọng (viết là V/x) thay vì về I.',
        example: 'Trong giọng G, B7 dẫn vào Em (V/vi); trong giọng C, D7 dẫn vào G (V/V).',
      },
    },
  },
  {
    id: 'five-of-six',
    group: 'keysHarmony',
    concepts: ['K8.5'],
    copy: {
      en: {
        name: 'V/vi (III7 → vi)',
        definition: 'A secondary dominant built on degree 3 that leads straight into vi via a semitone rise.',
        example: 'B7 → Em in G major (D♯ → E), or E7 → Am in C major (G♯ → A).',
      },
      vi: {
        name: 'V/vi (III7 → vi)',
        definition: 'Secondary dominant dựng trên bậc 3 để kéo thẳng về vi qua bước đi lên nửa cung.',
        example: 'B7 → Em trong giọng G (D♯ → E), hoặc E7 → Am trong giọng C (G♯ → A).',
      },
    },
  },
  {
    id: 'two-five-one',
    group: 'keysHarmony',
    concepts: ['K5.5'],
    copy: {
      en: {
        name: 'ii–V–I progression',
        definition: 'The core jazz cadence where ii prepares V7, which resolves to I.',
        example: 'In C major: Dm–G7–C (or Dm7–G7–Cmaj7), where F in G7 drops a semitone to E in C.',
      },
      vi: {
        name: 'Vòng ii–V–I',
        definition: 'Cadence cốt lõi của jazz: ii mở đường cho V7 rồi giải tỏa về I.',
        example: 'Trong giọng C: Dm–G7–C (hoặc Dm7–G7–Cmaj7), với F của G7 hạ nửa cung về E của C.',
      },
    },
  },
  {
    id: 'capo',
    group: 'keysHarmony',
    concepts: ['K8.4'],
    copy: {
      en: {
        name: 'Capo',
        definition: 'A clamp across one fret that raises all open strings by that many semitones so open shapes sound in a higher key.',
        example: 'Play G shapes with a capo on fret 2 and the guitar sounds in A.',
      },
      vi: {
        name: 'Capo',
        definition: 'Chiếc kẹp ngang một phím để nâng mọi dây buông lên bấy nhiêu nửa cung, giúp giữ open shape mà đổi giọng cao hơn.',
        example: 'Bấm các shape giọng G với capo phím 2 thì đàn vang ở giọng A.',
      },
    },
  },

  // --- Lead & Technique ---
  {
    id: 'pentatonic-boxes',
    group: 'leadTechnique',
    concepts: ['K3.4', 'K3.5'],
    copy: {
      en: {
        name: 'The five pentatonic boxes',
        definition: 'Five overlapping two-notes-per-string positions; box 1 starts with the minor root on string 6 under your index finger (even in major keys).',
        example: 'A minor pentatonic box 1 sits at frets 5–8; for A major pentatonic, place box 1 at F♯ (fret 2).',
      },
      vi: {
        name: 'Năm box pentatonic',
        definition: 'Năm thế bấm nối tiếp nhau (2 nốt mỗi dây); box 1 đặt root thứ trên dây 6 dưới ngón trỏ (kể cả khi chơi giọng trưởng).',
        example: 'A minor pentatonic box 1 nằm ở phím 5–8; với A major pentatonic, đặt box 1 ở F♯ (phím 2).',
      },
    },
  },
  {
    id: 'mode',
    group: 'leadTechnique',
    concepts: ['K3.3', 'K3.7'],
    copy: {
      en: {
        name: 'Mode (major vs minor pentatonic focus)',
        definition: 'Treating a different note of the same scale as home, or switching between major and minor pentatonic on the same root.',
        example: 'A–C–D–E–G sounds minor over Am (home A) and major over C (home C); A major vs A minor pentatonic share root A.',
      },
      vi: {
        name: 'Mode (đổi tâm hoặc đổi trưởng/thứ)',
        definition: 'Chọn một nốt khác trong cùng bộ nốt làm nhà, hoặc đổi qua lại giữa major và minor pentatonic trên cùng một root.',
        example: 'Bộ A–C–D–E–G nghe thứ trên Am (tâm A) và trưởng trên C (tâm C); A major và A minor pentatonic cùng root A.',
      },
    },
  },
  {
    id: 'three-notes-per-string',
    group: 'leadTechnique',
    concepts: ['K2.9'],
    copy: {
      en: {
        name: 'Three-notes-per-string',
        definition: 'A seven-note scale layout putting three consecutive scale notes on every string, giving seven positions.',
        example: 'In G major position 1: G–A–B on string 6 (frets 3–5–7), then C–D–E on string 5 (frets 3–5–7).',
      },
      vi: {
        name: 'Scale 3 nốt mỗi dây',
        definition: 'Cách chia scale bảy nốt với ba nốt liên tiếp trên mỗi dây, tạo ra bảy thế bấm dọc cần đàn.',
        example: 'Thế 1 của G trưởng: G–A–B trên dây 6 (phím 3–5–7), rồi C–D–E trên dây 5 (phím 3–5–7).',
      },
    },
  },
  {
    id: 'bend',
    group: 'leadTechnique',
    concepts: ['K6.3'],
    copy: {
      en: {
        name: 'String bends (half, whole, 1.5-step)',
        definition: 'Pushing a fretted string sideways to raise its pitch to a target 1 fret (half step), 2 frets (whole step) or 3 frets (1.5-step) higher.',
        example: 'On string 3, bend D at fret 7 up a whole step until it matches E at fret 9.',
      },
      vi: {
        name: 'Bend dây (nửa, một, một rưỡi cung)',
        definition: 'Đẩy ngang dây đang bấm để nâng cao độ tới nốt đích cao hơn 1 phím (nửa cung), 2 phím (một cung) hoặc 3 phím (một rưỡi cung).',
        example: 'Trên dây 3, bend D ở phím 7 lên một cung cho khớp cao độ E ở phím 9.',
      },
    },
  },
  {
    id: 'vibrato',
    group: 'leadTechnique',
    concepts: ['K6.3', 'K6.4'],
    copy: {
      en: {
        name: 'Vibrato',
        definition: 'Small, even pitch waves around a held note (or at the top of a bend) before settling back on pitch.',
        example: 'Bend D to E on string 3, hold it steady, then add slow, even waves and settle back on E.',
      },
      vi: {
        name: 'Vibrato',
        definition: 'Làm cao độ dao động nhẹ và đều quanh một nốt ngân (hoặc ở đỉnh cú bend) rồi dừng lại đúng cao độ.',
        example: 'Bend D lên E trên dây 3, giữ ổn định rồi rung nhẹ đều trước khi dừng ở đúng E.',
      },
    },
  },
  {
    id: 'legato',
    group: 'leadTechnique',
    concepts: ['K6.4'],
    copy: {
      en: {
        name: 'Legato (hammer-on, pull-off, slide)',
        definition: 'Connecting notes smoothly with the fretting hand without picking the second note again.',
        example: 'Pick A at fret 5 on string 5 and hammer onto C at fret 8 with one pick stroke.',
      },
      vi: {
        name: 'Legato (hammer-on, pull-off, slide)',
        definition: 'Nối các nốt mượt mà bằng tay bấm mà không cần gảy lại nốt thứ hai.',
        example: 'Gảy A ở phím 5 dây 5 rồi gõ (hammer-on) sang C ở phím 8 chỉ với một lần gảy.',
      },
    },
  },
  {
    id: 'tapping',
    group: 'leadTechnique',
    concepts: ['K6.4'],
    copy: {
      en: {
        name: 'Tapping',
        definition: 'Sounding a note by tapping a fret directly onto the fretboard with a picking-hand finger.',
        example: 'Tap fret 12 on string 1 with your picking-hand finger and pull off to fret 5.',
      },
      vi: {
        name: 'Tapping',
        definition: 'Tạo nốt bằng cách gõ thẳng một ngón của tay gảy xuống phím đàn.',
        example: 'Gõ phím 12 dây 1 bằng ngón tay phải rồi pull-off về phím 5.',
      },
    },
  },
  {
    id: 'palm-mute',
    group: 'leadTechnique',
    concepts: ['K6.5'],
    copy: {
      en: {
        name: 'Palm mute',
        definition: 'Resting the edge of your picking hand lightly on the strings near the bridge to shorten the ring while keeping pitch.',
        example: 'Palm-mute E5 near the bridge: short, tight sound—ease pressure if the pitch disappears.',
      },
      vi: {
        name: 'Palm mute',
        definition: 'Đặt nhẹ cạnh bàn tay gảy lên dây gần bridge để tiếng ngân ngắn lại mà vẫn rõ cao độ.',
        example: 'Palm-mute E5 gần bridge: tiếng gọn và chắc—nếu mất cao độ, chạm nhẹ hơn.',
      },
    },
  },
  {
    id: 'chug',
    group: 'leadTechnique',
    concepts: ['K6.5'],
    copy: {
      en: {
        name: 'Chug',
        definition: 'A short, percussive palm-muted stroke on the low strings (often eighth notes on power chords).',
        example: 'Two palm-muted E5 chugs on “1 and”, two on G5, two on A5, then rest on beat 4.',
      },
      vi: {
        name: 'Chug',
        definition: 'Nhát gảy ngắn, dứt khoát có palm mute trên các dây trầm (thường đi theo móc đơn trên power chord).',
        example: 'Hai tiếng chug E5 ở “1 và”, G5 ở “2 và”, A5 ở “3 và”, rồi nghỉ ở phách 4.',
      },
    },
  },
  {
    id: 'distortion',
    group: 'leadTechnique',
    concepts: ['K4.2'],
    copy: {
      en: {
        name: 'Distortion',
        definition: 'Overdrive/clipping that adds sustain and grit to electric guitar; simple intervals like power chords stay clear through it.',
        example: 'Play A5 (1–5) with distortion instead of a full 6-string chord so the low notes do not mud together.',
      },
      vi: {
        name: 'Distortion',
        definition: 'Hiệu ứng méo tiếng trên guitar điện giúp tăng độ ngân và độ gắt; các thế ít nốt như power chord vẫn nghe rõ khi bật nó.',
        example: 'Chơi A5 (1–5) với distortion thay vì hợp âm đủ 6 dây để tiếng trầm không bị đục.',
      },
    },
  },
  {
    id: 'double-stop',
    group: 'leadTechnique',
    concepts: ['K6.6'],
    copy: {
      en: {
        name: 'Double stop',
        definition: 'Two notes sounded together on neighbouring strings (often a 4th or 3rd apart).',
        example: 'Sound strings 2 and 1 together at fret 5 (E and A, a 4th apart) and slide in from fret 3.',
      },
      vi: {
        name: 'Double stop',
        definition: 'Hai nốt vang cùng lúc trên hai dây kế nhau (thường cách nhau quãng 4 hoặc quãng 3).',
        example: 'Gảy cùng lúc dây 2 và dây 1 ở phím 5 (E và A, cách quãng 4) rồi slide từ phím 3 lên.',
      },
    },
  },
  {
    id: 'motif',
    group: 'leadTechnique',
    concepts: ['K7.4'],
    copy: {
      en: {
        name: 'Motif',
        definition: 'A short, recognizable melodic idea that you repeat or vary instead of playing nonstop notes.',
        example: 'Play a 3-note idea in bar 1, repeat it with a new landing note in bar 3, and leave space in between.',
      },
      vi: {
        name: 'Motif',
        definition: 'Một ý nhạc ngắn dễ nhớ được lặp lại hoặc biến tấu thay vì chạy nốt liên tục không nghỉ.',
        example: 'Chơi một ý 3 nốt ở bar 1, lặp lại với nốt đáp mới ở bar 3 và chừa khoảng trống ở giữa.',
      },
    },
  },
];

export function findConceptEntry(id: string): ConceptEntry | undefined {
  return CONCEPT_GLOSSARY.find((entry) => entry.id === id);
}

export function conceptsInGroup(group: ConceptGroupId): readonly ConceptEntry[] {
  return CONCEPT_GLOSSARY.filter((entry) => entry.group === group);
}
