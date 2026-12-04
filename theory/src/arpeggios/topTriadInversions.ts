import { topTriadArpeggio, type ArpeggioVoicing } from '../core/fretboard';
import { CHORDS, type Chord, type DegreeLabel } from '../core/music';
import type { ArpeggioPattern } from './types';

function shapePattern(
  id: string,
  voicing: ArpeggioVoicing,
  formula: readonly DegreeLabel[],
): ArpeggioPattern {
  return {
    id,
    chord: voicing.chord,
    formula,
    minFret: voicing.minFret,
    maxFret: voicing.maxFret,
    box: { minFret: voicing.minFret, maxFret: voicing.maxFret },
    notes: voicing.notes,
    muted: voicing.muted,
    directions: ['up', 'down', 'upDown'],
    bpm: 76,
    subdivision: 1,
    beatsPerBar: 4,
  };
}

/**
 * Build the 4-variant pattern list (`all`, `root`, `inv1`, `inv2`) for a triad climbing
 * strings 3–2–1 from root position through both inversions.
 */
export function topTriadInversionPatterns(
  chord: Chord,
  inv2MinFret = 0,
): readonly ArpeggioPattern[] {
  const [d1, d3, d5] = CHORDS[chord.id].formula as readonly [DegreeLabel, DegreeLabel, DegreeLabel];
  const rootPos = topTriadArpeggio(chord, 0)!;
  const inv1 = topTriadArpeggio(chord, 1)!;
  const inv2 = topTriadArpeggio(chord, 2, { minFret: inv2MinFret })!;
  const shapes = [rootPos, inv1, inv2] as const;

  return [
    {
      id: 'all',
      chord,
      formula: [d1, d3, d5],
      minFret: Math.min(...shapes.map((v) => v.minFret)),
      maxFret: Math.max(...shapes.map((v) => v.maxFret)),
      notes: shapes.flatMap((v) => v.notes),
      muted: rootPos.muted,
      bars: shapes.map((v) => ({ chord: v.chord, notes: v.notes })),
      directions: ['up', 'down', 'upDown'],
      bpm: 76,
      subdivision: 1,
      beatsPerBar: 4,
    },
    shapePattern('root', rootPos, [d1, d3, d5]),
    shapePattern('inv1', inv1, [d3, d5, d1]),
    shapePattern('inv2', inv2, [d5, d1, d3]),
  ];
}
