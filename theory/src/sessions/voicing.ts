import type { ChordView } from '../lessons/keys';
import {
  barreOptions,
  fretsOf,
  midiAt,
  openVoicing,
  pitchAtPos,
  type BarreShape,
  type FretPos,
  type StringNumber,
} from '../core/fretboard';
import {
  chordNotes,
  chordSymbol,
  chordToneDegree,
  format,
  interval,
  parseNote,
  sameNote,
  transpose,
  type Chord,
  type ChordId,
  type DegreeLabel,
} from '../core/music';

export interface ShapeNote extends FretPos {
  readonly midi: number;
  readonly degree: DegreeLabel;
  readonly name: string;
}

export interface Shape {
  readonly chord: Chord;
  readonly symbol: string;
  readonly notes: readonly ShapeNote[]; // low string first (string 6 → 1)
  readonly muted: readonly StringNumber[];
  readonly barreFret: number | null; // null for an open shape
  readonly barreShape?: BarreShape | null;
}

/** The chords a beginner plays as open chords, by name; their shapes still come from openVoicing(). */
export const OPEN_SHAPE_CHORDS: readonly Chord[] = [
  // major: C, A, G, E, D
  ['C', 'major'],
  ['A', 'major'],
  ['G', 'major'],
  ['E', 'major'],
  ['D', 'major'],
  // minor: A, E, D
  ['A', 'minor'],
  ['E', 'minor'],
  ['D', 'minor'],
  // dom7: A, G, E, D, B
  ['A', 'dom7'],
  ['G', 'dom7'],
  ['E', 'dom7'],
  ['D', 'dom7'],
  ['B', 'dom7'],
].map(([r, id]) => ({ root: parseNote(r!), id: id as ChordId }));

function shapeNote(pos: FretPos, chord: Chord): ShapeNote {
  const context = chordNotes(chord);
  const pitch = pitchAtPos(pos, context);
  const degree = chordToneDegree(chord, pitch);
  if (!degree) {
    throw new Error(
      `Note at string ${pos.string} fret ${pos.fret} is not a chord tone of ${chordSymbol(chord)}`,
    );
  }
  return {
    ...pos,
    midi: midiAt(pos),
    degree,
    name: format(pitch),
  };
}

export function chordShape(chord: Chord): Shape {
  const isOpen = OPEN_SHAPE_CHORDS.some((c) => c.id === chord.id && sameNote(c.root, chord.root));
  if (isOpen) {
    const v = openVoicing(chord);
    if (v) {
      return {
        chord,
        symbol: chordSymbol(chord),
        notes: v.notes.map((p) => shapeNote(p, chord)),
        muted: v.muted,
        barreFret: null,
        barreShape: null,
      };
    }
  }

  const options = barreOptions(chord).filter((v) => v.fret >= 1);
  if (options.length > 0) {
    const best = options.reduce((min, o) => (o.fret < min.fret ? o : min));
    return {
      chord,
      symbol: chordSymbol(chord),
      notes: best.notes.map((p) => shapeNote(p, chord)),
      muted: best.muted,
      barreFret: best.fret,
      barreShape: best.shape,
    };
  }

  throw new Error(`No chord shape found for ${chordSymbol(chord)}`);
}

/**
 * Re-voices a `keys/family` chord for sessions: open shape for beginner chords (`OPEN_SHAPE_CHORDS`),
 * lowest barre >= 1 otherwise, or `view` unchanged when the chord has no barre shape (e.g. dim triad).
 */
export function sessionChordView(view: ChordView): ChordView {
  const isOpen = OPEN_SHAPE_CHORDS.some(
    (c) => c.id === view.chord.id && sameNote(c.root, view.chord.root),
  );
  if (isOpen || barreOptions(view.chord).some((v) => v.fret >= 1)) {
    const shape = chordShape(view.chord);
    return {
      ...view,
      shape: shape.barreShape ?? null,
      fret: shape.barreFret ?? 0,
      notes: shape.notes,
      muted: shape.muted,
    };
  }
  return view;
}

/** The notes' midi, low to high (string 6 → 1). */
export const shapeMidis = (s: Shape): number[] => s.notes.map((n) => n.midi);

/**
 * MIDI voicing (low to high) for a strummed or comped rhythm backing track: uses `chordShape()`,
 * except when an open shape puts a muddy low 3rd right above a low-E bass root (e.g. open G `43, 47`),
 * where the lowest barre voicing gives a clean open 5th (`43, 50`) in the bass and a full upper triad.
 */
export function backingMidis(chord: Chord): number[] {
  const midis = shapeMidis(chordShape(chord));
  if (midis.length >= 2 && midis[0]! < 46 && midis[1]! - midis[0]! <= 4) {
    const options = barreOptions(chord).filter((v) => v.fret >= 1);
    if (options.length > 0) {
      const best = options.reduce((min, o) => (o.fret < min.fret ? o : min));
      return best.notes.map((p) => midiAt(p));
    }
  }
  return midis;
}

/** A chord's selected degrees in the first octave of frets on the top three strings. */
export function upperVoicing(
  chord: Chord,
  degrees: readonly [DegreeLabel, DegreeLabel, DegreeLabel],
): Shape {
  const notes = ([3, 2, 1] as const).map((string, i) => {
    const pitch = transpose(chord.root, interval(degrees[i]!));
    return shapeNote({ string, fret: fretsOf(pitch, string, 11)[0]! }, chord);
  });
  return { chord, symbol: chordSymbol(chord), notes, muted: [6, 5, 4], barreFret: null };
}
