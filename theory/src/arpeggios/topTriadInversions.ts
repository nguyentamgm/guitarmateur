import {
  closestPath,
  topTriadArpeggio,
  type ArpeggioDirection,
  type ArpeggioNote,
  type ArpeggioVoicing,
} from '../core/fretboard';
import { CHORDS, diatonicChords, type Chord, type DegreeLabel } from '../core/music';
import type { ArpeggioPattern } from './types';

const TRIAD_BPM = 76;

/**
 * Eight-eighth-note 4/4 picking patterns on a 3-string triad `[low, mid, high]` (strings 3–2–1):
 * - `up`: 3+3+2 ascending cross-picking (`3–2–1–3–2–1–3–2`)
 * - `down`: 3+3+2 descending cross-picking (`1–2–3–1–2–3–1–2`)
 * - `upDown`: 4+4 symmetric wave (`3–2–1–2–3–2–1–2`)
 */
function triadBarRuns(
  notes: readonly ArpeggioNote[],
): Readonly<Record<ArpeggioDirection, readonly ArpeggioNote[]>> {
  const [low, mid, high] = [notes[0]!, notes[1]!, notes[2]!];
  return {
    up: [low, mid, high, low, mid, high, low, mid],
    down: [high, mid, low, high, mid, low, high, mid],
    upDown: [low, mid, high, mid, low, mid, high, mid],
  };
}

function multiBarRuns(
  voicings: readonly ArpeggioVoicing[],
): Readonly<Record<ArpeggioDirection, readonly (readonly ArpeggioNote[])[]>> {
  const perBar = voicings.map((v) => triadBarRuns(v.notes));
  return {
    up: perBar.map((b) => b.up),
    down: perBar.map((b) => b.down),
    upDown: perBar.map((b) => b.upDown),
  };
}

function frettedTopTriadOptions(chord: Chord): ArpeggioVoicing[] {
  const out: ArpeggioVoicing[] = [];
  for (const inv of [0, 1, 2] as const) {
    let minFret = 1;
    while (minFret <= 15) {
      const found = topTriadArpeggio(chord, inv, { minFret, maxFret: 15 });
      if (!found) break;
      out.push(found);
      minFret = found.minFret + 1;
    }
  }
  return out;
}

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
    runsByDirection: multiBarRuns([voicing]),
    directions: ['up', 'down', 'upDown'],
    feels: ['straight', 'shuffle'],
    bpm: TRIAD_BPM,
    subdivision: 2,
    beatsPerBar: 4,
  };
}

/**
 * Build the 5-variant pattern list (`all`, `changes`, `root`, `inv1`, `inv2`) for a triad on
 * strings 3–2–1:
 * - `all`: 4-bar vertical climb up and back (`Root → Inv 1 → Inv 2 → Inv 1`)
 * - `changes`: 4-bar voice-led `I–IV–V–I` / `i–iv–v–i` in one compact fret neighborhood via `closestPath()`
 * - `root`, `inv1`, `inv2`: isolated 1-bar 8th-note rolls for each grip
 */
export function topTriadInversionPatterns(
  chord: Chord,
  inv2MinFret = 0,
): readonly ArpeggioPattern[] {
  const [d1, d3, d5] = CHORDS[chord.id].formula as readonly [
    DegreeLabel,
    DegreeLabel,
    DegreeLabel,
  ];
  const rootPos = topTriadArpeggio(chord, 0)!;
  const inv1 = topTriadArpeggio(chord, 1)!;
  const inv2 = topTriadArpeggio(chord, 2, { minFret: inv2MinFret })!;
  const shapes = [rootPos, inv1, inv2] as const;
  const climbBars = [rootPos, inv1, inv2, inv1] as const;

  const mode = chord.id === 'minor' ? 'minor' : 'major';
  const diatonic = diatonicChords({ tonic: chord.root, mode }, 3);
  const [ivChord, vChord] = [4, 5].map((deg) => diatonic[deg - 1]!.chord);
  const changesBars = closestPath(
    [[rootPos], frettedTopTriadOptions(ivChord!), frettedTopTriadOptions(vChord!), [rootPos]],
    (v) => (v.minFret + v.maxFret) / 2,
  );
  const changesMinFret = Math.min(...changesBars.map((v) => v.minFret));
  const changesMaxFret = Math.max(...changesBars.map((v) => v.maxFret));
  const changesNotesMap = new Map<string, ArpeggioNote>();
  for (const bar of changesBars) {
    for (const n of bar.notes) {
      const key = `${n.string}/${n.fret}`;
      if (!changesNotesMap.has(key)) changesNotesMap.set(key, n);
    }
  }

  return [
    {
      id: 'all',
      chord,
      formula: [d1, d3, d5],
      minFret: Math.min(...shapes.map((v) => v.minFret)),
      maxFret: Math.max(...shapes.map((v) => v.maxFret)),
      frames: shapes.map((v, i) => ({
        index: i + 1,
        minFret: v.minFret,
        maxFret: v.maxFret,
      })),
      notes: shapes.flatMap((v) => v.notes),
      muted: rootPos.muted,
      bars: climbBars.map((v) => ({ chord: v.chord, notes: v.notes })),
      runsByDirection: multiBarRuns(climbBars),
      directions: ['up', 'down', 'upDown'],
      feels: ['straight', 'shuffle'],
      bpm: TRIAD_BPM,
      subdivision: 2,
      beatsPerBar: 4,
    },
    {
      id: 'changes',
      chord,
      formula: [d1, d3, d5],
      minFret: changesMinFret,
      maxFret: changesMaxFret,
      box: { minFret: changesMinFret, maxFret: changesMaxFret },
      notes: [...changesNotesMap.values()],
      muted: rootPos.muted,
      bars: changesBars.map((v) => ({ chord: v.chord, notes: v.notes })),
      runsByDirection: multiBarRuns(changesBars),
      directions: ['up', 'down', 'upDown'],
      feels: ['straight', 'shuffle'],
      bpm: TRIAD_BPM,
      subdivision: 2,
      beatsPerBar: 4,
    },
    shapePattern('root', rootPos, [d1, d3, d5]),
    shapePattern('inv1', inv1, [d3, d5, d1]),
    shapePattern('inv2', inv2, [d5, d1, d3]),
  ];
}
