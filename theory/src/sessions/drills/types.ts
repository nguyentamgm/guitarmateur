import type { FretPos } from '../../core/fretboard';
import type { Chord } from '../../core/music';
import type { Sound } from '../sound';

export interface DrillQuestion {
  readonly answer: string; // one of the drill's answer ids
  readonly sound: Sound;
  readonly compare?: Sound; // played after a wrong answer
  readonly detail?: string; // fills {detail} in copy: a chord symbol, a fret, a note name
  readonly vars?: Readonly<Record<string, string | number>>; // named values for localized prompts
  readonly revealSound?: Sound; // played when the learner opens the answer
  /** Optional reference sound the learner can play before answering (e.g. the key's root note). */
  readonly hintSound?: Sound;
  readonly chord?: Chord;
  readonly pos?: FretPos;
  readonly run?: number; // optional run count for repetition avoidance
}

export interface DrillOptions {
  /** Optional key tonic chosen by the learner (e.g. 'G'); omitted means random from the drill's keys. */
  readonly key?: string;
}

export interface Drill {
  readonly answers: readonly string[];
  /** Optional example sound per answer id for hearing choices side by side before starting. */
  readonly examples?: Readonly<Record<string, Sound>>;
  /** Optional key tonics the learner can choose (first is the default); UI adds an "All" option. */
  readonly keys?: readonly string[];
  /** Optional per-key example sounds; falls back to `examples` when omitted or when no single key is chosen. */
  examplesFor?(key?: string): Readonly<Record<string, Sound>> | undefined;
  next(random: () => number, previous?: DrillQuestion, options?: DrillOptions): DrillQuestion;
}
