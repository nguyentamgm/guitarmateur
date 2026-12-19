import type { BackingStyle } from '../core/audio';
import type { LegatoNote, NeckNote } from '../core/fretboard';
import type { Chord, ChordId, DegreeLabel, Mode, NoteName } from '../core/music';
import type { Lang } from '../i18n';

export type LegatoGroupId = 'foundations' | 'pentatonic' | 'threePerString' | 'soloing';
export const LEGATO_GROUPS: readonly LegatoGroupId[] = ['foundations', 'pentatonic', 'threePerString', 'soloing'];

export type LegatoLevelId = 1 | 2 | 3;
export const LEGATO_LEVELS: readonly LegatoLevelId[] = [1, 2, 3];

export type LegatoDirection = 'up' | 'down' | 'upDown';
export type LegatoFeel = 'straight' | 'shuffle';
export type LegatoLabels = 'degrees' | 'notes' | 'fingers';

/** Notes per beat: eighths, triplets or sixteenths. */
export type Subdivision = 2 | 3 | 4;

/**
 * One rung of an exercise's ladder. Each level changes at least one thing besides the tempo: the
 * split of the beat, how often the pick sounds, the range, or where the groups fall in the beat.
 */
export interface LegatoLevel {
  readonly level: LegatoLevelId;
  readonly subdivision: Subdivision;
  /** Starting tempo, and the tempo the level is aimed at (the speed-up stops there). */
  readonly bpm: number;
  readonly goalBpm: number;
  /** Directions offered (first is the default); omit for one fixed direction. */
  readonly directions?: readonly LegatoDirection[];
  /** Feels offered when the subdivision is 2 (first is the default); omit for straight only. */
  readonly feels?: readonly LegatoFeel[];
  /** A backing style for this level instead of the exercise's (sixteenths over a straight beat). */
  readonly backingStyle?: BackingStyle;
}

export interface LegatoInput {
  /** The key's root; the exercise says which mode. */
  readonly tonic: NoteName;
  readonly level: LegatoLevelId;
  readonly direction: LegatoDirection;
  /** A new lick (`newLick` exercises): 0 is the lick the copy describes. */
  readonly seed: number;
}

/** A note drawn on the Part 2 neck, with the finger that frets it. */
export interface MapNote extends NeckNote {
  readonly finger: LegatoNote['finger'];
}

/** A numbered outline on the neck: a box (pentatonic) or a position (three notes per string). */
export interface FretSpan {
  readonly index: number;
  readonly minFret: number;
  readonly maxFret: number;
}

/** What one level plays: the timed line and what the neck shows around it. */
export interface LegatoPhrase {
  readonly notes: readonly LegatoNote[];
  /** Cells per beat of `cell` and `cells`: the subdivision, or 12 when a line mixes triplets and sixteenths. */
  readonly perBeat: number;
  /** Cells in one loop: whole bars, so every pass starts on beat 1. */
  readonly cells: number;
  /** Position or box outlines on the neck (the hand's frame). */
  readonly frames: readonly FretSpan[];
  /** Notes drawn on the neck: the line's notes, or the whole position they come from. */
  readonly map: readonly MapNote[];
  /** One chord per bar, when the line follows chord changes. */
  readonly chords?: readonly Chord[];
  /** Indexes of landing notes (a target on a chord change, a held note), ringed on the neck. */
  readonly targets?: readonly number[];
  /**
   * The bar of the backing form (from 0) the line starts on, for a line written to land on one
   * chord of the form (`chords` are then the form's chords from here). It plays once a pass; without
   * it, a line that fits the form a whole number of times loops through it.
   */
  readonly startBar?: number;
}

/** A chord by its root's degree in the key and its quality: Am = { root: '1', id: 'minor' } in A minor. */
export interface LegatoChordSpec {
  readonly root: DegreeLabel;
  readonly id: ChordId;
}

export interface LegatoBacking {
  readonly mode: Mode;
  readonly bars: readonly LegatoChordSpec[];
  readonly style: BackingStyle;
  readonly bpm: number;
}

export type LegatoProseBlock = string | readonly string[];

export interface LegatoCopy {
  readonly title: string;
  readonly summary: string;
  /** Shown in the page hero under the Goal label (separate from the index-card `summary`). */
  readonly goal?: string;
  /** Part 1: what each hand does, what to listen for, why the pattern is hard. */
  readonly howItWorks: readonly LegatoProseBlock[];
  /** What each level asks, shown under the level picker. */
  readonly levels: readonly [string, string, string];
  /** Part 2 caption under the neck. */
  readonly fretboardNote: string;
  /** Part 3 caption under the tab. */
  readonly patternNote: string;
  /** Part 4 intro above the backing. */
  readonly backingNote: string;
}

export interface LegatoExercise {
  /** English, URL-safe: /theory/legato/<slug>. */
  readonly slug: string;
  readonly group: LegatoGroupId;
  /** Sessions that suggest this exercise (optional practice, never part of finishing them). */
  readonly sessions: readonly string[];
  /** Optional `/theory/concepts#<id>` entries linked in the hero. */
  readonly concepts?: readonly string[];
  /** Keys offered, by root (the first is the default), in `backing.mode`. */
  readonly keys: readonly string[];
  /** Initial fretboard dot labels (defaults to `'degrees'`). */
  readonly defaultLabels?: LegatoLabels;
  readonly levels: readonly [LegatoLevel, LegatoLevel, LegatoLevel];
  readonly phrase: (input: LegatoInput) => LegatoPhrase;
  /** Levels that offer a "New lick" button: their phrase depends on `seed`. */
  readonly newLick?: readonly LegatoLevelId[];
  readonly backing: LegatoBacking;
  readonly copy: Readonly<Record<Lang, LegatoCopy>>;
}
