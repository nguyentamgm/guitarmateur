import {
  diatonicChords,
  format,
  parseNote,
  type Chord,
  type DegreeLabel,
  type ChordId,
  type NoteName,
} from '../../core/music';
import { chordIn } from '../chordSpec';
import { strummed, then, type Sound, type SoundEvent } from '../sound';
import { chordShape, shapeMidis } from '../voicing';
import type { Drill, DrillOptions, DrillQuestion } from './types';

const ANSWERS = ['2', '3', '4'] as const;
export type OddChordAnswer = (typeof ANSWERS)[number];

const KEY_NAMES = ['G', 'D', 'A', 'C'] as const;
const KEYS: readonly NoteName[] = KEY_NAMES.map(parseNote);

export interface OutsideChordDef {
  readonly spec: { readonly root: DegreeLabel; readonly id: ChordId };
  readonly replaceDeg: number;
}

export const OUTSIDE_CHORDS: readonly OutsideChordDef[] = [
  { spec: { root: 'b7', id: 'major' }, replaceDeg: 5 },
  { spec: { root: '4', id: 'minor' }, replaceDeg: 4 },
  { spec: { root: '3', id: 'dom7' }, replaceDeg: 6 },
];

const OTHER_DEGREES = [1, 4, 5] as const;

const pick = <T>(items: readonly T[], random: () => number): T =>
  items[Math.min(items.length - 1, Math.floor(random() * items.length))]!;

function fourBarSound(barsChords: readonly Chord[]): Sound {
  const events: SoundEvent[] = [];
  for (let barIdx = 0; barIdx < barsChords.length; barIdx++) {
    const midis = shapeMidis(chordShape(barsChords[barIdx]!));
    for (let beat = 0; beat < 4; beat++) {
      events.push(strummed(midis, barIdx * 4 + beat, 1));
    }
  }
  return { bpm: 85, events };
}

// Worked-example previews: bar 2 uses ♭VII, bar 3 uses iv, bar 4 uses III7.
function examplesForTonic(tonic: NoteName): Readonly<Record<OddChordAnswer, Sound>> {
  const key = { tonic: format(tonic), mode: 'major' as const };
  const diatonic = diatonicChords({ tonic, mode: 'major' }).map((d) => d.chord);
  const home = diatonic[0]!;
  const ivMajor = diatonic[3]!;
  const vMajor = diatonic[4]!;
  const flat7 = chordIn(key, OUTSIDE_CHORDS[0]!.spec).chord;
  const minor4 = chordIn(key, OUTSIDE_CHORDS[1]!.spec).chord;
  const three7 = chordIn(key, OUTSIDE_CHORDS[2]!.spec).chord;
  return {
    '2': fourBarSound([home, flat7, ivMajor, home]),
    '3': fourBarSound([home, ivMajor, minor4, home]),
    '4': fourBarSound([home, ivMajor, vMajor, three7]),
  };
}

const EXAMPLES = examplesForTonic(KEYS[0]!);

export interface OddChordQuestion extends DrillQuestion {
  readonly keyTonic?: NoteName;
  readonly barsChords?: readonly Chord[];
  readonly diatonicBarsChords?: readonly Chord[];
  readonly outsideChord?: Chord;
}

export const oddChord: Drill = {
  answers: ANSWERS,
  keys: KEY_NAMES,
  examples: EXAMPLES,
  examplesFor(key?: string) {
    const tonic = key ? KEYS.find((t) => format(t) === key) : undefined;
    return tonic ? examplesForTonic(tonic) : EXAMPLES;
  },
  next(random: () => number, previous?: DrillQuestion, options?: DrillOptions): OddChordQuestion {
    const availableAnswers =
      previous && previous.run === 2
        ? ANSWERS.filter((a) => a !== previous.answer)
        : ANSWERS;

    const answer = pick(availableAnswers, random);
    const run = previous && previous.answer === answer ? (previous.run ?? 1) + 1 : 1;

    const outsideBarIdx = Number(answer) - 1; // 1, 2, or 3 (0-indexed)

    const chosen = options?.key ? KEYS.find((t) => format(t) === options.key) : undefined;
    const tonic = chosen ?? pick(KEYS, random);
    const key = { tonic: format(tonic), mode: 'major' as const };
    const diatonicList = diatonicChords({ tonic, mode: 'major' }).map((d) => d.chord);
    const home = diatonicList[0]!;

    const outsideDef = pick(OUTSIDE_CHORDS, random);
    const outsideSpec = chordIn(key, outsideDef.spec);
    const replaceSpec = chordIn(key, outsideDef.replaceDeg);
    const outsideChord = outsideSpec.chord;
    const replaceChord = replaceSpec.chord;

    const soundBars: Chord[] = [home, home, home, home];
    const diatonicBars: Chord[] = [home, home, home, home];

    for (let i = 1; i < 4; i++) {
      if (i === outsideBarIdx) {
        soundBars[i] = outsideChord;
        diatonicBars[i] = replaceChord;
      } else {
        const deg = pick(OTHER_DEGREES, random);
        const chord = diatonicList[deg - 1]!;
        soundBars[i] = chord;
        diatonicBars[i] = chord;
      }
    }

    const sound = fourBarSound(soundBars);
    const diatonicSound = fourBarSound(diatonicBars);

    const compare = then(sound, diatonicSound, 1);
    const detail = `${outsideSpec.roman} (${outsideSpec.symbol})`;
    const diatonic = `${replaceSpec.roman} (${replaceSpec.symbol})`;

    return {
      answer,
      sound,
      compare,
      detail,
      vars: { diatonic },
      chord: outsideChord,
      run,
      keyTonic: tonic,
      barsChords: soundBars,
      diatonicBarsChords: diatonicBars,
      outsideChord,
    };
  },
};
