import type { BackingStyle } from '../core/audio';
import type {
  ArpeggioDirection,
  ArpeggioNote,
  ArpeggioStart,
  GuideTonePair,
  StringNumber,
} from '../core/fretboard';

export type ArpeggioFeel = 'straight' | 'shuffle';
import type { Chord, ChordId, DegreeLabel, Mode } from '../core/music';
import type { Lang } from '../i18n';

export type ArpeggioGroupId = 'triads' | 'sevenths' | 'soloing';
export const ARPEGGIO_GROUPS: readonly ArpeggioGroupId[] = [
  'triads',
  'sevenths',
  'soloing',
];

export interface ArpeggioKey {
  readonly tonic: string;
  readonly mode: Mode;
}

export type ArpeggioChordSpec = number | { readonly root: DegreeLabel; readonly id: ChordId };

export interface ArpeggioPatternBar {
  readonly chord: Chord;
  readonly notes: readonly ArpeggioNote[];
}

export interface ArpeggioPattern {
  readonly id: string;
  readonly chord: Chord;
  readonly formula: readonly DegreeLabel[];
  readonly minFret: number;
  readonly maxFret: number;
  readonly box?: { readonly minFret: number; readonly maxFret: number };
  /** Optional numbered position outlines on the neck (e.g. the 3 triad inversions up the neck). */
  readonly frames?: readonly {
    readonly index: number;
    readonly minFret: number;
    readonly maxFret: number;
  }[];
  readonly notes: readonly ArpeggioNote[];
  /** Optional background scale notes (drawn dimmed, e.g. pentatonic box 1). */
  readonly scaleContext?: readonly ArpeggioNote[];
  readonly muted?: readonly StringNumber[];
  /** Optional multi-bar sequence for chord-change or voice-leading exercises. */
  readonly bars?: readonly ArpeggioPatternBar[];
  /** Play every bar of `bars` in exactly `beatsPerBar × subdivision` notes, whatever the direction and start. */
  readonly fitBars?: boolean;
  /** Optional pre-directed multi-bar runs per direction (e.g. arpeggio + passing-note phrases). */
  readonly runsByDirection?: Readonly<
    Partial<Record<ArpeggioDirection, readonly (readonly ArpeggioNote[])[]>>
  >;
  /** Highlight bar-1 end and nearest bar-2 start notes on the neck and label directions as cross-bar reversals. */
  readonly voiceLeading?: boolean;
  /** Optional `♭7 → 3` guide-tone resolutions highlighted on the fretboard with halos and connecting lines. */
  readonly guidePairs?: readonly GuideTonePair[];
  readonly directions: readonly ArpeggioDirection[];
  /** Starting degrees offered in Part 3; omit or ['1'] for root-first only. */
  readonly starts?: readonly ArpeggioStart[];
  /** Rhythm feels offered in Part 3 when subdivision is 2; omit for straight only. */
  readonly feels?: readonly ArpeggioFeel[];
  readonly bpm: number;
  /** Notes per beat: 1 = quarter notes, 2 = eighth notes (default 2). */
  readonly subdivision?: 1 | 2;
  readonly beatsPerBar?: 3 | 4;
}

export interface ArpeggioBacking {
  readonly in: ArpeggioKey;
  readonly bars: readonly ArpeggioChordSpec[];
  readonly style: BackingStyle;
  readonly bpm: number;
  readonly keys?: readonly string[];
  readonly fullChords?: boolean;
}

export type ArpeggioProseBlock = string | readonly string[];

export interface ArpeggioCopy {
  readonly title: string;
  readonly summary: string;
  /** Part 1: short paragraphs or bullet lists explaining how the formula works. */
  readonly howItWorks: readonly ArpeggioProseBlock[];
  /** Labels for pattern variants when `patterns.length > 1`. */
  readonly variants?: Readonly<Record<string, string>>;
  /** Part 2 caption under the fretboard. */
  readonly fretboardNote: string;
  /** Part 3 caption under the tab and tempo controls. */
  readonly patternNote: string;
  /** Part 4 intro above the backing track. */
  readonly backingNote: string;
}

export interface Arpeggio {
  /** English, URL-safe: /theory/arpeggios/<slug>. */
  readonly slug: string;
  readonly group: ArpeggioGroupId;
  /** Suggested sessions that link to this arpeggio (Option A). */
  readonly sessions: readonly string[];
  /** Optional `/theory/concepts#<id>` glossary entries linked in the hero. */
  readonly concepts?: readonly string[];
  readonly patterns: readonly ArpeggioPattern[];
  readonly backing: ArpeggioBacking;
  readonly copy: Readonly<Record<Lang, ArpeggioCopy>>;
}
