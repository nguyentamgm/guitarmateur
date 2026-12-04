/**
 * The Part 3 tab of an arpeggio pattern: its notes in playing order for a direction and start
 * degree, plus the note indexes where each new bar begins.
 */
import {
  arpeggioOrder,
  fitRun,
  upAndDown,
  voiceLeadRuns,
  type ArpeggioDirection,
  type ArpeggioNote,
  type ArpeggioStart,
} from '../core/fretboard';
import type { ArpeggioPattern } from './types';

export interface TabRun {
  readonly notes: ArpeggioNote[];
  /** Index of the first note of bar 2, bar 3, … */
  readonly barLines: number[];
}

function orderBar(
  notes: readonly ArpeggioNote[],
  direction: ArpeggioDirection,
  start: ArpeggioStart,
  anchorStart: boolean,
): ArpeggioNote[] {
  const preDirected = notes.length >= 2 && notes[1]!.midi < notes[0]!.midi;
  if (preDirected) {
    if (direction === 'up') return [...notes];
    if (direction === 'down') return [...notes].reverse();
    return upAndDown(notes);
  }
  return arpeggioOrder(notes, direction, start, { anchorStart });
}

/**
 * One bar of exactly `cells` steps (`fitBars`): Up and Down run from the start degree and turn
 * around if the bar's notes run out; Up–down climbs for half the bar plus one note, then comes back.
 */
function fittedBar(
  notes: readonly ArpeggioNote[],
  direction: ArpeggioDirection,
  start: ArpeggioStart,
  anchorStart: boolean,
  cells: number,
): ArpeggioNote[] {
  if (direction !== 'upDown') return fitRun(orderBar(notes, direction, start, anchorStart), cells);
  const up = orderBar(notes, 'up', start, anchorStart);
  return fitRun(up.slice(0, Math.floor(cells / 2) + 1), cells);
}

export function buildTabRun(
  pattern: ArpeggioPattern,
  direction: ArpeggioDirection,
  start: ArpeggioStart,
): TabRun {
  const customBars = pattern.runsByDirection?.[direction];
  if (customBars && customBars.length > 0) {
    const notes: ArpeggioNote[] = [];
    const barLines: number[] = [];
    customBars.forEach((barNotes, i) => {
      if (i > 0) barLines.push(notes.length);
      notes.push(...barNotes);
    });
    return { notes, barLines };
  }
  const anchorStart = (pattern.starts?.length ?? 0) > 1;
  if (pattern.bars && pattern.bars.length > 0) {
    const runs =
      pattern.voiceLeading && (direction !== 'up' || start !== '1')
        ? voiceLeadRuns(
            pattern.bars.map((b) => b.chord),
            pattern.minFret,
            pattern.maxFret,
            {
              notesPerBar: pattern.bars[0]!.notes.length,
              initialDirection: direction === 'down' ? 'down' : 'up',
              start,
            },
          )
        : null;
    const cells = (pattern.beatsPerBar ?? 4) * (pattern.subdivision ?? 2);
    const notes: ArpeggioNote[] = [];
    const barLines: number[] = [];
    pattern.bars.forEach((bar, i) => {
      if (i > 0) barLines.push(notes.length);
      notes.push(
        ...(runs?.[i] ??
          (pattern.fitBars
            ? fittedBar(bar.notes, direction, start, anchorStart, cells)
            : orderBar(bar.notes, direction, start, anchorStart))),
      );
    });
    return { notes, barLines };
  }
  return { notes: arpeggioOrder(pattern.notes, direction, start, { anchorStart }), barLines: [] };
}
