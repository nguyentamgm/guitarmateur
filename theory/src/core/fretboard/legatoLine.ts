/**
 * Legato lines on the neck (K6.4): which notes the pick sounds and which the fretting hand plays
 * alone, and which finger frets each note. Rules, not tables: a note on the same string as the one
 * before is a hammer-on going up and a pull-off going down; a new string is picked, or hammered
 * from nowhere when the line asks for pure legato. `legatoFaults()` states the rules a line must
 * keep, so every generated exercise is checked by the same test.
 */
import type { NeckNote } from './notes';

export type LegatoTechnique = 'pick' | 'hammer' | 'pull' | 'slide' | 'hammerFromNowhere';

/** Fretting finger, index = 1 … little finger = 4; 0 for an open string. */
export type Finger = 0 | 1 | 2 | 3 | 4;

export interface LegatoNote extends NeckNote {
  readonly finger: Finger;
  readonly technique: LegatoTechnique;
  /** Cell the note starts on, in the phrase's grid. */
  readonly cell: number;
  /** Cells it lasts. */
  readonly cells: number;
  /** Shake the note over its second half (a held landing note). */
  readonly vibrato?: boolean;
}

/** How a line starts a note on a new string. */
export type NewString =
  /** The pick sounds it: the usual legato, one pick per string. */
  | 'pick'
  /** The fretting hand hammers it from nowhere, whichever way the line moves (pure legato). */
  | 'nowhere'
  /** Hammered from nowhere going up, picked going down. */
  | 'nowhereUp';

export interface TechniqueOptions {
  readonly newString?: NewString;
  /** Indexes of notes slid into from the note before (same string). */
  readonly slides?: ReadonlySet<number>;
  /** Notes the pick sounds even on the same string (a new beat at a warm-up level). */
  readonly picked?: (index: number) => boolean;
}

/** The technique of every note of a line, by rule. The first note is always picked. */
export function techniques(notes: readonly NeckNote[], opts: TechniqueOptions = {}): LegatoTechnique[] {
  const { newString = 'pick', slides, picked } = opts;
  return notes.map((n, i): LegatoTechnique => {
    const prev = notes[i - 1];
    if (!prev) return 'pick';
    if (picked?.(i)) return 'pick';
    if (prev.string === n.string) {
      if (prev.midi === n.midi) return 'pick';
      if (slides?.has(i)) return 'slide';
      return n.midi > prev.midi ? 'hammer' : 'pull';
    }
    if (newString === 'nowhere') return 'hammerFromNowhere';
    if (newString === 'nowhereUp' && n.midi > prev.midi) return 'hammerFromNowhere';
    return 'pick';
  });
}

export interface HandOptions {
  /** Fret under the first finger before the line starts; default the first fretted note's fret. */
  readonly anchor?: number;
  /** Reach a fourth fret above the first finger with the little finger instead of moving the hand. */
  readonly stretch?: boolean;
}

/**
 * Fingers for a line played with one hand that moves only when it must: a note inside the four
 * frets under the hand takes the finger over it; a note above moves the first finger onto it; a
 * note below moves the little finger onto it. Open strings take 0.
 */
export function handFingers(notes: readonly Pick<NeckNote, 'fret'>[], opts: HandOptions = {}): Finger[] {
  let anchor = opts.anchor ?? notes.find((n) => n.fret > 0)?.fret ?? 1;
  return notes.map((n): Finger => {
    if (n.fret === 0) return 0;
    const reach = opts.stretch ? 4 : 3;
    if (n.fret > anchor + reach) anchor = n.fret;
    else if (n.fret < anchor) anchor = Math.max(1, n.fret - 3);
    return Math.min(4, n.fret - anchor + 1) as Finger;
  });
}

/** Text of a tab number with its technique (K6.4): '5', 'h7', 'p5', '/9', '\7', and '~' for vibrato. */
export function legatoText(note: LegatoNote, prev?: Pick<NeckNote, 'fret'>): string {
  const mark =
    note.technique === 'hammer' || note.technique === 'hammerFromNowhere'
      ? 'h'
      : note.technique === 'pull'
        ? 'p'
        : note.technique === 'slide'
          ? prev && prev.fret > note.fret
            ? '\\'
            : '/'
          : '';
  return `${mark}${note.fret}${note.vibrato ? '~' : ''}`;
}

/**
 * What is wrong with a line, if anything: the first note must be sounded by a pick or a hammer
 * from nowhere; a hammer-on goes up and a pull-off down, on the string of the note before; a slide
 * stays on that string, with no rest before it; a fretted note takes finger 1–4 and an open string
 * 0; notes do not overlap.
 */
export function legatoFaults(notes: readonly LegatoNote[]): string[] {
  const faults: string[] = [];
  notes.forEach((n, i) => {
    const at = `note ${i + 1} (${n.string}:${n.fret} ${n.technique})`;
    const prev = notes[i - 1];
    if (n.fret === 0 ? n.finger !== 0 : n.finger < 1 || n.finger > 4) faults.push(`${at}: finger ${n.finger}`);
    if (!prev) {
      if (n.technique !== 'pick' && n.technique !== 'hammerFromNowhere') faults.push(`${at}: a line starts with a pick`);
      return;
    }
    if (n.cell < prev.cell + prev.cells) faults.push(`${at}: starts before the note before ends`);
    if (n.technique === 'hammer' || n.technique === 'pull' || n.technique === 'slide') {
      if (n.string !== prev.string) faults.push(`${at}: legato onto another string`);
      if (n.cell !== prev.cell + prev.cells) faults.push(`${at}: legato after a rest`);
      if (n.technique === 'hammer' && n.midi <= prev.midi) faults.push(`${at}: a hammer-on goes up`);
      if (n.technique === 'pull' && n.midi >= prev.midi) faults.push(`${at}: a pull-off goes down`);
      if (n.technique === 'slide' && n.midi === prev.midi) faults.push(`${at}: a slide moves`);
    }
  });
  return faults;
}

/**
 * A legato burst into a target note: the `length` notes just below the target (`from` 'below',
 * climbing) or just above it (`from` 'above', falling) in a run ordered by pitch, then the target.
 * In a three-notes-per-string position that is a run of hammer-ons or pull-offs that changes string
 * where the position does. Undefined when the run has too few notes on that side.
 */
export function burstInto<T>(run: readonly T[], target: number, length: number, from: 'below' | 'above'): T[] | undefined {
  const start = from === 'below' ? target - length : target + length;
  if (start < 0 || start >= run.length) return undefined;
  const out: T[] = [];
  for (let i = start; i !== target; i += from === 'below' ? 1 : -1) out.push(run[i]!);
  return [...out, run[target]!];
}
