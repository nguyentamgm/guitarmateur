import { describe, expect, it } from 'vitest';
import { chordNotes, parseNote, pc, progression, type Chord, type ChordId } from '../music';
import {
  arpeggioOrder,
  arpeggioSequence,
  barreVoicing,
  bluesDom7Arpeggios,
  chordTonesInWindow,
  dom7WithBluesScale,
  guideTonePairs,
  inPositionArpeggios,
  majorTriadInPentatonic,
  midiAt,
  minorTriadInBox1,
  octaveArpeggio,
  openChordArpeggio,
  pentatonicBoxContext,
  singleStringArpeggio,
  soloCapstone,
  topTriadArpeggio,
  voiceLeadProgression,
  voiceLeadRuns,
} from './index';

const n = parseNote;
const chord = (root: string, id: ChordId): Chord => ({ root: n(root), id });

describe('openChordArpeggio', () => {
  it('derives Em and E open chord arpeggios with degree ♭3 vs 3 on string 3', () => {
    const em = openChordArpeggio(chord('E', 'minor'))!;
    const e = openChordArpeggio(chord('E', 'major'))!;
    expect(em.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '6/0:1',
      '5/2:5',
      '4/2:1',
      '3/0:b3',
      '2/0:5',
      '1/0:1',
    ]);
    expect(e.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '6/0:1',
      '5/2:5',
      '4/2:1',
      '3/1:3',
      '2/0:5',
      '1/0:1',
    ]);
    expect(openChordArpeggio(chord('F', 'major'))).toBeNull();
  });
});

describe('topTriadArpeggio', () => {
  it('derives root position, 1st inversion, and 2nd inversion on strings 3-2-1', () => {
    const cRoot = topTriadArpeggio(chord('C', 'major'), 0)!;
    const cInv1 = topTriadArpeggio(chord('C', 'major'), 1)!;
    const cInv2 = topTriadArpeggio(chord('C', 'major'), 2)!;
    expect(cRoot.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '3/5:1',
      '2/5:3',
      '1/3:5',
    ]);
    expect(cInv1.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '3/9:3',
      '2/8:5',
      '1/8:1',
    ]);
    expect(cInv2.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '3/0:5',
      '2/1:1',
      '1/0:3',
    ]);

    const amRoot = topTriadArpeggio(chord('A', 'minor'), 0)!;
    const amInv1 = topTriadArpeggio(chord('A', 'minor'), 1)!;
    const amInv2 = topTriadArpeggio(chord('A', 'minor'), 2)!;
    expect(amRoot.notes.map((x) => x.degree)).toEqual(['1', 'b3', '5']);
    expect(amInv1.notes.map((x) => x.degree)).toEqual(['b3', '5', '1']);
    expect(amInv2.notes.map((x) => x.degree)).toEqual(['5', '1', 'b3']);
    for (const v of [amRoot, amInv1, amInv2]) {
      expect(v.notes[1]!.midi).toBeGreaterThan(v.notes[0]!.midi);
      expect(v.notes[2]!.midi).toBeGreaterThan(v.notes[1]!.midi);
    }
  });
});

describe('singleStringArpeggio', () => {
  it('lists all chord tones along one string in ascending fret order', () => {
    const am = singleStringArpeggio(chord('A', 'minor'), 1, { minFret: 0, maxFret: 12 });
    expect(am.notes.map((x) => `${x.fret}:${x.degree}`)).toEqual([
      '0:5',
      '5:1',
      '8:b3',
      '12:5',
    ]);
  });
});

describe('octaveArpeggio', () => {
  it('builds 1-octave and 2-octave E-shape triads and 7th chords', () => {
    const g1 = octaveArpeggio(chord('G', 'major'), { octaves: 1, shape: 'E' })!;
    expect(g1.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '6/3:1',
      '5/2:3',
      '5/5:5',
      '4/5:1',
    ]);

    const g2 = octaveArpeggio(chord('G', 'major'), { octaves: 2, shape: 'E' })!;
    expect(g2.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '6/3:1',
      '5/2:3',
      '5/5:5',
      '4/5:1',
      '3/4:3',
      '2/3:5',
      '1/3:1',
    ]);

    const aDom7 = octaveArpeggio(chord('A', 'dom7'), { octaves: 2, shape: 'E' })!;
    expect(aDom7.notes.map((x) => x.degree)).toEqual(['1', '3', '5', 'b7', '1', '3', '5', 'b7', '1']);
    expect(aDom7.notes.at(-1)!.midi - aDom7.notes[0]!.midi).toBe(24);

    // 1-octave dominant 7 (E shape) places ♭7 two frets below the octave root on string 4.
    const aDom7One = octaveArpeggio(chord('A', 'dom7'), { octaves: 1, shape: 'E' })!;
    expect(aDom7One.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '6/5:1',
      '5/4:3',
      '5/7:5',
      '4/5:b7',
      '4/7:1',
    ]);
    expect(aDom7One.notes.at(-1)!.midi - aDom7One.notes[0]!.midi).toBe(12);

    const eDom7One = octaveArpeggio(chord('E', 'dom7'), { octaves: 1, shape: 'E' })!;
    expect(eDom7One.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '6/0:1',
      '6/4:3',
      '5/2:5',
      '4/0:b7',
      '4/2:1',
    ]);
    for (const root of ['A', 'E', 'G', 'D']) {
      const v = octaveArpeggio(chord(root, 'dom7'), { octaves: 1, shape: 'E' })!;
      const flat7 = v.notes.find((x) => x.degree === 'b7')!;
      const octaveRoot = v.notes.at(-1)!;
      expect(flat7.string).toBe(4);
      expect(octaveRoot.string).toBe(4);
      expect(octaveRoot.fret - flat7.fret).toBe(2);
    }

    // Sharp spelling (C♯ in A) and full containment of the E-shape barre chord.
    const aMajor = octaveArpeggio(chord('A', 'major'), { octaves: 2, shape: 'E' })!;
    expect(aMajor.notes.map((x) => x.name)).toEqual(['A', 'C♯', 'E', 'A', 'C♯', 'E', 'A']);
    const aBarre = barreVoicing(chord('A', 'major'), 'E')!;
    for (const b of aBarre.notes) {
      expect(aMajor.notes.some((x) => x.string === b.string && x.fret === b.fret)).toBe(true);
    }
  });

  it('keeps E-shape minor triad inside minor pentatonic box 1 frets across keys', () => {
    const amBox1 = pentatonicBoxContext(n('A'), 'minorPentatonic');
    const am = octaveArpeggio(chord('A', 'minor'), { octaves: 2, shape: 'E' })!;
    expect(am.notes.map((x) => x.degree)).toEqual(['1', 'b3', '5', '1', 'b3', '5', '1']);
    expect(am.minFret).toBeGreaterThanOrEqual(amBox1.minFret);
    expect(am.maxFret).toBeLessThanOrEqual(amBox1.maxFret);
    for (const note of am.notes) {
      expect(amBox1.notes.some((b) => b.string === note.string && b.fret === note.fret)).toBe(true);
    }

    // Open E-shape minor stays inside open box 1 (0–3) across all 6 strings.
    const emBox1 = pentatonicBoxContext(n('E'), 'minorPentatonic');
    const em = octaveArpeggio(chord('E', 'minor'), { octaves: 2, shape: 'E' })!;
    expect(em.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '6/0:1',
      '6/3:b3',
      '5/2:5',
      '4/2:1',
      '3/0:b3',
      '2/0:5',
      '1/0:1',
    ]);
    expect(em.minFret).toBe(emBox1.minFret);
    expect(em.maxFret).toBe(emBox1.maxFret);

    // Flat spelling (B♭ in Gm) and full containment in Gm box 1.
    const gmBox1 = pentatonicBoxContext(n('G'), 'minorPentatonic');
    const gm = octaveArpeggio(chord('G', 'minor'), { octaves: 2, shape: 'E' })!;
    expect(gm.notes.map((x) => x.name)).toEqual(['G', 'B♭', 'D', 'G', 'B♭', 'D', 'G']);
    expect(gm.minFret).toBe(gmBox1.minFret);
    expect(gm.maxFret).toBe(gmBox1.maxFret);
  });

  it('builds A-shape and C-shape 2-octave triads from string 5', () => {
    const cA = octaveArpeggio(chord('C', 'major'), { octaves: 2, shape: 'A' })!;
    expect(cA.notes[0]).toMatchObject({ string: 5, fret: 3, degree: '1' });
    expect(cA.notes.at(-1)).toMatchObject({ string: 1, fret: 8, degree: '1' });
    expect(cA.notes.map((x) => x.degree)).toEqual(['1', '3', '5', '1', '3', '5', '1']);

    const dC = octaveArpeggio(chord('D', 'major'), { octaves: 2, shape: 'C' })!;
    expect(dC.notes[0]).toMatchObject({ string: 5, fret: 5, degree: '1' });
    expect(dC.notes.map((x) => x.degree)).toEqual(['1', '3', '5', '1', '3', '5', '1']);
    expect(dC.muted).toEqual([6]);

    // A-shape major and minor triads contain their A-shape barre chord voicings.
    for (const c of [chord('C', 'major'), chord('D', 'minor')]) {
      const arp = octaveArpeggio(c, { octaves: 2, shape: 'A' })!;
      const barre = barreVoicing(c, 'A')!;
      for (const b of barre.notes) {
        expect(arp.notes.some((x) => x.string === b.string && x.fret === b.fret)).toBe(true);
      }
      expect(arp.muted).toEqual([6]);
      expect(arp.notes.at(-1)!.midi - arp.notes[0]!.midi).toBe(24);
    }

    // C-shape minor triads reach behind the string-5 root and climb two octaves.
    const amC = octaveArpeggio(chord('A', 'minor'), { octaves: 2, shape: 'C' })!;
    expect(amC.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '5/12:1',
      '4/10:b3',
      '3/9:5',
      '2/10:1',
      '1/8:b3',
      '1/12:5',
      '1/17:1',
    ]);
    expect(amC.muted).toEqual([6]);
    expect(amC.notes.at(-1)!.midi - amC.notes[0]!.midi).toBe(24);
  });

  it('builds 2-octave dom7 arpeggios in E shape and A shape with correct spelling', () => {
    const a7E = octaveArpeggio(chord('A', 'dom7'), { octaves: 2, shape: 'E' })!;
    expect(a7E.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '6/5:1',
      '5/4:3',
      '5/7:5',
      '4/5:b7',
      '4/7:1',
      '3/6:3',
      '2/5:5',
      '2/8:b7',
      '1/5:1',
    ]);
    expect(a7E.muted).toEqual([]);

    const d7A = octaveArpeggio(chord('D', 'dom7'), { octaves: 2, shape: 'A' })!;
    expect(d7A.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '5/5:1',
      '5/9:3',
      '4/7:5',
      '3/5:b7',
      '3/7:1',
      '2/7:3',
      '1/5:5',
      '1/8:b7',
      '1/10:1',
    ]);
    expect(d7A.muted).toEqual([6]);
    expect(d7A.notes.at(-1)!.midi - d7A.notes[0]!.midi).toBe(24);

    // High-neck A shape (fret 12) and flat spelling (B♭ in C7).
    const a7A = octaveArpeggio(chord('A', 'dom7'), { octaves: 2, shape: 'A', minFret: 12 })!;
    expect(a7A.notes[0]).toMatchObject({ string: 5, fret: 12, degree: '1' });
    expect(a7A.notes.at(-1)).toMatchObject({ string: 1, fret: 17, degree: '1' });

    const c7A = octaveArpeggio(chord('C', 'dom7'), { octaves: 2, shape: 'A' })!;
    expect(c7A.notes.map((x) => x.name)).toEqual(['C', 'E', 'G', 'B♭', 'C', 'E', 'G', 'B♭', 'C']);
  });

  it('builds 2-octave maj7 and m7 arpeggios in E and A shapes and aligns Am7 with minor pentatonic box 1', () => {
    const cmaj7E = octaveArpeggio(chord('C', 'maj7'), { octaves: 2, shape: 'E' })!;
    expect(cmaj7E.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '6/8:1',
      '5/7:3',
      '5/10:5',
      '4/9:7',
      '4/10:1',
      '3/9:3',
      '2/8:5',
      '1/7:7',
      '1/8:1',
    ]);
    expect(cmaj7E.notes.map((x) => x.name)).toEqual(['C', 'E', 'G', 'B', 'C', 'E', 'G', 'B', 'C']);

    const cm7E = octaveArpeggio(chord('C', 'm7'), { octaves: 2, shape: 'E' })!;
    expect(cm7E.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '6/8:1',
      '6/11:b3',
      '5/10:5',
      '4/8:b7',
      '4/10:1',
      '3/8:b3',
      '2/8:5',
      '2/11:b7',
      '1/8:1',
    ]);
    expect(cm7E.notes.map((x) => x.name)).toEqual(['C', 'E♭', 'G', 'B♭', 'C', 'E♭', 'G', 'B♭', 'C']);

    const am7E = octaveArpeggio(chord('A', 'm7'), { octaves: 2, shape: 'E' })!;
    const amBox1 = pentatonicBoxContext(n('A'), 'minorPentatonic');
    expect(am7E.notes.map((x) => x.degree)).toEqual(['1', 'b3', '5', 'b7', '1', 'b3', '5', 'b7', '1']);
    for (const note of am7E.notes) {
      expect(amBox1.notes.some((b) => b.string === note.string && b.fret === note.fret)).toBe(true);
    }

    const cmaj7A = octaveArpeggio(chord('C', 'maj7'), { octaves: 2, shape: 'A' })!;
    expect(cmaj7A.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '5/3:1',
      '5/7:3',
      '4/5:5',
      '3/4:7',
      '3/5:1',
      '2/5:3',
      '1/3:5',
      '1/7:7',
      '1/8:1',
    ]);
    expect(cmaj7A.muted).toEqual([6]);

    const dm7A = octaveArpeggio(chord('D', 'm7'), { octaves: 2, shape: 'A' })!;
    expect(dm7A.notes.map((x) => `${x.string}/${x.fret}:${x.degree}`)).toEqual([
      '5/5:1',
      '5/8:b3',
      '4/7:5',
      '3/5:b7',
      '3/7:1',
      '2/6:b3',
      '1/5:5',
      '1/8:b7',
      '1/10:1',
    ]);
    expect(dm7A.muted).toEqual([6]);
  });
});

describe('arpeggioOrder and arpeggioSequence', () => {
  it('supports up, down, upDown and starting from 1, 3, or 5', () => {
    const g2 = octaveArpeggio(chord('G', 'major'), { octaves: 2, shape: 'E' })!.notes;
    expect(arpeggioOrder(g2, 'up', '1').map((x) => x.degree)).toEqual(['1', '3', '5', '1', '3', '5', '1']);
    expect(arpeggioOrder(g2, 'down', '1').map((x) => x.degree)).toEqual(['1', '5', '3', '1', '5', '3', '1']);
    expect(arpeggioOrder(g2, 'upDown', '1')).toHaveLength(13);
    expect(arpeggioOrder(g2, 'up', '3')[0]!.degree).toBe('3');
    expect(arpeggioOrder(g2, 'up', '5')[0]!.degree).toBe('5');
    // Down with a start begins on the highest note of that degree, then descends.
    const g2Down3 = arpeggioOrder(g2, 'down', '3');
    expect(g2Down3.map((x) => x.degree)).toEqual(['3', '1', '5', '3', '1']);
    expect(g2Down3[0]!.midi).toBe(59); // B3 (string 3 fret 4), not the top root G4
    expect(g2Down3.every((x, i) => i === 0 || x.midi < g2Down3[i - 1]!.midi)).toBe(true);
    expect(arpeggioOrder(g2, 'upDown', '3').map((x) => x.degree)).toEqual([
      '3', '5', '1', '3', '5', '1', '5', '3', '1', '5', '3',
    ]);

    // Am box 1 (frets 5-8) slices cleanly from ♭3 or 5.
    const amBox1 = pentatonicBoxContext(n('A'), 'minorPentatonic', 0);
    const amPool = chordTonesInWindow(chord('A', 'minor'), amBox1.minFret, amBox1.maxFret);
    expect(arpeggioOrder(amPool, 'up', '3').map((x) => x.degree)).toEqual([
      'b3', '5', '1', 'b3', '5', '1', 'b3',
    ]);
    expect(arpeggioOrder(amPool, 'up', '5').map((x) => x.degree)).toEqual([
      '5', '1', 'b3', '5', '1', 'b3',
    ]);
    const amDown5 = arpeggioOrder(amPool, 'down', '5');
    expect(amDown5.map((x) => x.degree)).toEqual(['5', 'b3', '1', '5', 'b3', '1']);
    expect(amDown5[0]!.midi).toBe(64); // E4 (string 2 fret 5), the highest 5th in box 1

    // A 3-note top triad rotates cleanly when starting on 3rd or 5th.
    const cTop = topTriadArpeggio(chord('C', 'major'), 0)!.notes;
    expect(arpeggioOrder(cTop, 'up', '3').map((x) => x.degree)).toEqual(['3', '5', '1']);
    expect(arpeggioOrder(cTop, 'up', '5').map((x) => x.degree)).toEqual(['5', '1', '3']);

    // With anchorStart, start='1' slices from the first root even when 3rd/5th sits lower in the window.
    const cInGWindow = chordTonesInWindow(chord('C', 'major'), 2, 5);
    expect(arpeggioOrder(cInGWindow, 'up', '1', { anchorStart: true }).map((x) => x.degree)).toEqual([
      '1', '3', '5', '1', '3', '5',
    ]);

    expect(arpeggioSequence(g2, 'threes', 'up').slice(0, 3).map((x) => x.degree)).toEqual(['1', '3', '5']);
  });
});

describe('inPositionArpeggios', () => {
  it('keeps I – IV – V – I inside one 4-fret window across keys with correct spelling', () => {
    const gChords = progression(n('G'), 'I-IV-V').map((d) => d.chord);
    const gSet = inPositionArpeggios([gChords[0]!, gChords[1]!, gChords[2]!, gChords[0]!]);
    expect(gSet.minFret).toBe(2);
    expect(gSet.maxFret).toBe(5);
    expect(gSet.bars).toHaveLength(4);
    for (const bar of gSet.bars) {
      expect(bar.minFret).toBe(2);
      expect(bar.maxFret).toBe(5);
      expect(new Set(bar.notes.map((x) => x.degree))).toEqual(new Set(['1', '3', '5']));
      for (const note of bar.notes) {
        expect(note.fret).toBeGreaterThanOrEqual(2);
        expect(note.fret).toBeLessThanOrEqual(5);
      }
    }

    const aChords = progression(n('A'), 'I-IV-V').map((d) => d.chord);
    const aSet = inPositionArpeggios([aChords[0]!, aChords[1]!, aChords[2]!, aChords[0]!]);
    expect([aSet.minFret, aSet.maxFret]).toEqual([4, 7]);
    expect(aSet.notes.map((x) => x.name)).toContain('C♯');
    expect(aSet.notes.map((x) => x.name)).toContain('G♯');

    const cChords = progression(n('C'), 'I-IV-V').map((d) => d.chord);
    const cSet = inPositionArpeggios([cChords[0]!, cChords[1]!, cChords[2]!, cChords[0]!]);
    expect([cSet.minFret, cSet.maxFret]).toEqual([7, 10]);

    const fChords = progression(n('F'), 'I-IV-V').map((d) => d.chord);
    const fSet = inPositionArpeggios([fChords[0]!, fChords[1]!, fChords[2]!, fChords[0]!]);
    expect([fSet.minFret, fSet.maxFret]).toEqual([0, 3]);
    expect(fSet.notes.map((x) => x.name)).toContain('B♭');
  });
});

describe('chordTonesInWindow and voiceLeadRuns', () => {
  it('collects chord tones inside a 4-fret window and connects chords with minimal jumps', () => {
    const chords = progression(n('G'), 'I-IV-V').map((d) => d.chord);
    const pool = chordTonesInWindow(chords[0]!, 2, 5);
    expect(pool.every((x) => x.fret >= 2 && x.fret <= 5)).toBe(true);
    expect(pool.every((x) => chordNotes(chords[0]!).some((t) => pc(t) === pc(x.name === 'B' ? n('B') : n(x.name === 'G' ? 'G' : 'D'))))).toBe(true);
    for (let i = 1; i < pool.length; i++) {
      expect(pool[i]!.midi).toBeGreaterThan(pool[i - 1]!.midi);
    }

    const runs = voiceLeadRuns(chords, 2, 5, { notesPerBar: 4, initialDirection: 'up' });
    expect(runs).toHaveLength(3);
    expect(runs[0]![1]!.midi).toBeGreaterThan(runs[0]![0]!.midi); // bar 0 up
    expect(runs[1]![1]!.midi).toBeLessThan(runs[1]![0]!.midi); // bar 1 down
    expect(runs[2]![1]!.midi).toBeGreaterThan(runs[2]![0]!.midi); // bar 2 up
    // Voice-led bar crossings stay within a few semitones.
    expect(Math.abs(runs[0]!.at(-1)!.midi - runs[1]![0]!.midi)).toBeLessThanOrEqual(4);
    expect(Math.abs(runs[1]!.at(-1)!.midi - runs[2]![0]!.midi)).toBeLessThanOrEqual(4);
    // Every note in each bar belongs to its chord.
    runs.forEach((bar, i) => {
      const allowed = new Set(chordNotes(chords[i]!).map(pc));
      for (const note of bar) expect(allowed.has(midiAt(note) % 12)).toBe(true);
    });
  });

  it('derives a 4-fret voice-led I–IV–V–I progression and 2-chord pairs across keys', () => {
    const [I, IV, V] = progression(n('G'), 'I-IV-V').map((d) => d.chord);
    const flow = voiceLeadProgression([I!, IV!, V!, I!], { notesPerBar: 4 });
    expect([flow.minFret, flow.maxFret]).toEqual([2, 5]);
    expect(flow.bars).toHaveLength(4);
    expect(flow.bars[0]!.notes.at(-1)!.midi).toBe(flow.bars[1]!.notes[0]!.midi);
    expect(Math.abs(flow.bars[1]!.notes.at(-1)!.midi - flow.bars[2]!.notes[0]!.midi)).toBe(1);
    expect(Math.abs(flow.bars[2]!.notes.at(-1)!.midi - flow.bars[3]!.notes[0]!.midi)).toBe(1);

    const cdPair = voiceLeadProgression([IV!, V!], {
      minFret: flow.minFret,
      maxFret: flow.maxFret,
      notesPerBar: 4,
    });
    expect(cdPair.bars).toHaveLength(2);
    expect(cdPair.bars[0]!.notes.map((x) => `${x.string}/${x.fret}`)).toEqual([
      '6/3',
      '5/3',
      '4/2',
      '4/5',
    ]);
    expect(cdPair.bars[1]!.notes.map((x) => `${x.string}/${x.fret}`)).toEqual([
      '4/4',
      '5/5',
      '6/5',
      '6/2',
    ]);

    const cChords = progression(n('C'), 'I-IV-V').map((d) => d.chord);
    const cFlow = voiceLeadProgression([cChords[0]!, cChords[1]!, cChords[2]!, cChords[0]!], {
      notesPerBar: 4,
    });
    expect([cFlow.minFret, cFlow.maxFret]).toEqual([7, 10]);

    const dChords = progression(n('D'), 'I-IV-V').map((d) => d.chord);
    const dFlow = voiceLeadProgression([dChords[0]!, dChords[1]!, dChords[2]!, dChords[0]!], {
      notesPerBar: 4,
    });
    expect([dFlow.minFret, dFlow.maxFret]).toEqual([9, 12]);
    expect(dFlow.notes.map((x) => x.name)).toContain('F♯');
  });

  it('derives ii–V7–I voice leading from 3rd or ♭7 and finds same-string ♭7 → 3 guide-tone pairs', () => {
    const [ii, V, I] = progression(n('C'), 'ii-V-I').map((d) => d.chord);
    const pos = inPositionArpeggios([I!, ii!, V!]);
    expect([pos.minFret, pos.maxFret]).toEqual([7, 10]);

    const fromThird = voiceLeadProgression([ii!, V!, I!, I!], {
      minFret: pos.minFret,
      maxFret: pos.maxFret,
      notesPerBar: 4,
      start: '3',
    });
    expect(fromThird.bars[0]!.notes[0]!.degree).toBe('b3');
    // V7 ends on ♭7 (F) and resolves down 1 semitone to 3 (E) on Imaj7.
    const vEnd = fromThird.bars[1]!.notes.at(-1)!;
    const iStart = fromThird.bars[2]!.notes[0]!;
    expect(vEnd.degree).toBe('b7');
    expect(iStart.degree).toBe('3');
    expect(vEnd.midi - iStart.midi).toBe(1);

    const fromSeventh = voiceLeadProgression([ii!, V!, I!, I!], {
      minFret: pos.minFret,
      maxFret: pos.maxFret,
      notesPerBar: 4,
      start: 'b7',
    });
    expect(fromSeventh.bars[0]!.notes[0]!.degree).toBe('b7');

    const cPairs = guideTonePairs([ii!, V!, I!, I!], pos.minFret, pos.maxFret);
    expect(cPairs.map((p) => `${p.from.string}/${p.from.fret}:${p.from.name}->${p.to.string}/${p.to.fret}:${p.to.name}`)).toEqual([
      '4/10:C->4/9:B',
      '3/10:F->3/9:E',
    ]);

    const [fIi, fV, fI] = progression(n('F'), 'ii-V-I').map((d) => d.chord);
    const fPos = inPositionArpeggios([fI!, fIi!, fV!]);
    const fPairs = guideTonePairs([fIi!, fV!, fI!, fI!], fPos.minFret, fPos.maxFret);
    expect(fPairs.map((p) => `${p.from.string}/${p.from.fret}:${p.from.name}->${p.to.string}/${p.to.fret}:${p.to.name}`)).toEqual([
      '4/3:F->4/2:E',
      '3/3:B♭->3/2:A',
    ]);
  });
});

describe('bluesDom7Arpeggios', () => {
  it('places I7 (E shape) and IV7/V7 (A shape) in one neighborhood across the 12-bar form', () => {
    const aBlues = bluesDom7Arpeggios(n('A'));
    expect(aBlues.bars).toHaveLength(12);
    expect(aBlues.bars.map((b) => b.degree)).toEqual([
      'I', 'I', 'I', 'I',
      'IV', 'IV', 'I', 'I',
      'V', 'IV', 'I', 'I',
    ]);
    expect(aBlues.shapes.I.notes[0]).toMatchObject({ string: 6, fret: 5, degree: '1' });
    expect(aBlues.shapes.IV.notes[0]).toMatchObject({ string: 5, fret: 5, degree: '1' });
    expect(aBlues.shapes.V.notes[0]).toMatchObject({ string: 5, fret: 7, degree: '1' });
    expect(aBlues.minFret).toBe(4);
    expect(aBlues.maxFret).toBe(12);

    for (const bar of aBlues.bars) {
      expect(bar.notes.map((x) => x.degree)).toEqual(['1', '3', '5', 'b7', '1', '3', '5', 'b7']);
      const allowed = new Set(chordNotes(bar.chord).map(pc));
      for (const note of bar.notes) expect(allowed.has(midiAt(note) % 12)).toBe(true);
    }

    // Keys high on string 6 (D at fret 10) keep V7 above the anchor instead of wrapping to open string 5,
    // and flat keys (F) spell IV7 as B♭7 with E♭/A♭ cleanly.
    const dBlues = bluesDom7Arpeggios(n('D'));
    expect(dBlues.shapes.V.notes[0]).toMatchObject({ string: 5, fret: 12, degree: '1' });
    const fBlues = bluesDom7Arpeggios(n('F'));
    expect(fBlues.shapes.IV.notes.map((x) => x.name)).toContain('A♭');
  });
});

describe('minorTriadInBox1', () => {
  it('separates minor triad frame (1, ♭3, 5) from passing notes (4, ♭7) and builds beat-aligned phrases across keys', () => {
    const am = minorTriadInBox1(n('A'));
    expect(am.box).toEqual({ minFret: 5, maxFret: 8 });
    expect(am.scaleNotes).toHaveLength(12);
    expect(am.chordNotes).toHaveLength(8);
    expect(new Set(am.chordNotes.map((x) => x.degree))).toEqual(new Set(['1', 'b3', '5']));

    const triadDegrees = new Set(['1', 'b3', '5']);
    const passingDegrees = new Set(['4', 'b7']);
    const upFlat = am.runsByDirection.up.flat();
    const downFlat = am.runsByDirection.down.flat();
    expect(am.runsByDirection.up).toHaveLength(2);
    expect(am.runsByDirection.down).toHaveLength(2);
    expect(am.runsByDirection.upDown).toHaveLength(4);
    expect(upFlat.map((x) => x.degree)).toEqual(['b3', '4', '5', 'b7', '1', '4', '5', 'b7']);
    expect(downFlat.map((x) => x.degree)).toEqual(['1', 'b7', '5', '4', 'b3', 'b7', '5', '4']);
    for (let i = 1; i < upFlat.length; i++) expect(upFlat[i]!.midi).toBeGreaterThan(upFlat[i - 1]!.midi);
    for (let i = 1; i < downFlat.length; i++) expect(downFlat[i]!.midi).toBeLessThan(downFlat[i - 1]!.midi);
    for (const bar of am.runsByDirection.upDown) {
      expect(bar).toHaveLength(4);
      expect(triadDegrees.has(bar[0]!.degree)).toBe(true);
      expect(passingDegrees.has(bar[1]!.degree)).toBe(true);
      expect(triadDegrees.has(bar[2]!.degree)).toBe(true);
      expect(passingDegrees.has(bar[3]!.degree)).toBe(true);
    }

    // Open E minor box 1 (frets 0–3) and flat spelling in G minor (frets 3–6, B♭).
    const em = minorTriadInBox1(n('E'));
    expect(em.box).toEqual({ minFret: 0, maxFret: 3 });
    expect(em.runsByDirection.up[0]!.map((x) => `${x.string}/${x.fret}`)).toEqual([
      '6/3',
      '5/0',
      '5/2',
      '4/0',
    ]);

    const gm = minorTriadInBox1(n('G'));
    expect(gm.box).toEqual({ minFret: 3, maxFret: 6 });
    expect(gm.chordNotes.map((x) => x.name)).toContain('B♭');
  });
});

describe('majorTriadInPentatonic', () => {
  it('places I–V–vi–IV triads inside the E-shape major pentatonic box with 2/6 passing bridges across keys', () => {
    const g = majorTriadInPentatonic(n('G'));
    expect(g.box).toEqual({ minFret: 2, maxFret: 5 });
    expect(g.scaleNotes).toHaveLength(12);
    expect(g.bars).toHaveLength(4);
    expect(g.bars.map((b) => `${b.chord.root.letter}:${b.chord.id}`)).toEqual([
      'G:major',
      'D:major',
      'E:minor',
      'C:major',
    ]);

    for (const bar of g.bars) {
      for (const note of bar.notes) {
        expect(note.fret).toBeGreaterThanOrEqual(2);
        expect(note.fret).toBeLessThanOrEqual(5);
      }
      expect(new Set(bar.notes.map((x) => x.degree))).toEqual(
        new Set(bar.chord.id === 'minor' ? ['1', 'b3', '5'] : ['1', '3', '5']),
      );
    }

    const passing = new Set(['2', '6']);
    for (const dir of ['up', 'down', 'upDown'] as const) {
      const runs = g.runsByDirection[dir];
      expect(runs).toHaveLength(4);
      runs.forEach((barNotes, i) => {
        expect(barNotes).toHaveLength(4);
        const allowed = new Set(chordNotes(g.bars[i]!.chord).map(pc));
        expect(allowed.has(midiAt(barNotes[0]!) % 12)).toBe(true);
        expect(passing.has(barNotes[1]!.degree)).toBe(true);
        expect(allowed.has(midiAt(barNotes[2]!) % 12)).toBe(true);
        expect(passing.has(barNotes[3]!.degree)).toBe(true);
      });
    }

    for (const barNotes of g.runsByDirection.up) {
      for (let i = 1; i < barNotes.length; i++) {
        expect(barNotes[i]!.midi).toBeGreaterThan(barNotes[i - 1]!.midi);
      }
    }
    for (const barNotes of g.runsByDirection.down) {
      for (let i = 1; i < barNotes.length; i++) {
        expect(barNotes[i]!.midi).toBeLessThan(barNotes[i - 1]!.midi);
      }
    }
    const loop = g.runsByDirection.upDown;
    for (let i = 0; i < loop.length; i++) {
      const next = loop[(i + 1) % loop.length]!;
      expect(Math.abs(loop[i]!.at(-1)!.midi - next[0]!.midi)).toBeLessThanOrEqual(3);
    }

    const c = majorTriadInPentatonic(n('C'));
    expect(c.box).toEqual({ minFret: 7, maxFret: 10 });
    const d = majorTriadInPentatonic(n('D'));
    expect(d.box).toEqual({ minFret: 9, maxFret: 12 });
    expect(d.bars[0]!.notes.map((x) => x.name)).toContain('F♯');
    expect(d.bars[1]!.notes.map((x) => x.name)).toContain('C♯');
  });
});

describe('dom7WithBluesScale', () => {
  it('overlays I7–IV7–V7 dominant 7th chord tones onto minor blues box 1 and weaves ♭3→3 / ♭5→5 phrases across keys', () => {
    const a = dom7WithBluesScale(n('A'));
    expect(a.box).toEqual({ minFret: 5, maxFret: 8 });
    expect(a.scaleNotes).toHaveLength(14);
    expect(a.scaleNotes.filter((x) => x.degree === 'b5')).toHaveLength(2);
    expect(a.bars.map((b) => `${b.chord.root.letter}:${b.chord.id}`)).toEqual([
      'A:dom7',
      'D:dom7',
      'E:dom7',
    ]);

    for (const bar of a.bars) {
      expect(new Set(bar.notes.map((x) => x.degree))).toEqual(new Set(['1', '3', '5', 'b7']));
      for (const note of bar.notes) {
        expect(note.fret).toBeGreaterThanOrEqual(a.box.minFret);
        expect(note.fret).toBeLessThanOrEqual(a.box.maxFret);
      }
    }

    // I7 ascending bar passes chromatically through ♭5 → 5 and ♭3 → 3.
    const iUp = a.bars[0]!.runsByDirection.up[0]!;
    expect(iUp.map((x) => x.degree)).toEqual(['1', 'b3', 'b5', '5', 'b7', '1', 'b3', '3']);
    for (const dir of ['up', 'down'] as const) {
      for (const barNotes of a.runsByDirection[dir]) {
        expect(barNotes).toHaveLength(8);
        for (let i = 1; i < barNotes.length; i++) {
          if (dir === 'up') expect(barNotes[i]!.midi).toBeGreaterThan(barNotes[i - 1]!.midi);
          else expect(barNotes[i]!.midi).toBeLessThan(barNotes[i - 1]!.midi);
        }
      }
    }

    // 4-bar upDown loop links I7 → IV7 → V7 → I7 with <= 2-semitone bar crossings.
    const loop = a.runsByDirection.upDown;
    expect(loop).toHaveLength(4);
    for (let i = 0; i < loop.length; i++) {
      expect(loop[i]).toHaveLength(8);
      const next = loop[(i + 1) % loop.length]!;
      expect(Math.abs(loop[i]!.at(-1)!.midi - next[0]!.midi)).toBeLessThanOrEqual(2);
    }

    // Open E (0–3), G (3–6), and flat spelling in F (1–4, B♭/E♭/A♭).
    const e = dom7WithBluesScale(n('E'));
    expect(e.box).toEqual({ minFret: 0, maxFret: 3 });
    expect(e.bars[0]!.notes.find((x) => x.degree === '3')?.name).toBe('G♯');

    const g = dom7WithBluesScale(n('G'));
    expect(g.box).toEqual({ minFret: 3, maxFret: 6 });

    const f = dom7WithBluesScale(n('F'));
    expect(f.box).toEqual({ minFret: 1, maxFret: 4 });
    expect(f.scaleNotes.map((x) => x.name)).toContain('A♭');
    expect(f.bars[1]!.notes.map((x) => x.name)).toContain('B♭');
  });
});

describe('soloCapstone', () => {
  it('combines I–vi–IV–V chord tones on beats 1 and 3 with major-scale passing notes on beats 2 and 4 and voice-led 8-bar loops across keys', () => {
    const g = soloCapstone(n('G'));
    expect(g.box).toEqual({ minFret: 2, maxFret: 5 });
    expect(g.scaleNotes).toHaveLength(17);
    expect(g.bars.map((b) => `${b.chord.root.letter}:${b.chord.id}`)).toEqual([
      'G:major',
      'E:minor',
      'C:major',
      'D:major',
    ]);

    for (const bar of g.bars) {
      for (const note of bar.notes) {
        expect(note.fret).toBeGreaterThanOrEqual(g.box.minFret);
        expect(note.fret).toBeLessThanOrEqual(g.box.maxFret);
      }
      expect(new Set(bar.notes.map((x) => x.degree))).toEqual(
        new Set(bar.chord.id === 'minor' ? ['1', 'b3', '5'] : ['1', '3', '5']),
      );
    }

    const scalePcs = new Set(g.scaleNotes.map((x) => midiAt(x) % 12));
    for (const dir of ['up', 'down', 'upDown'] as const) {
      const runs = g.runsByDirection[dir];
      expect(runs).toHaveLength(8);
      runs.forEach((barNotes, i) => {
        expect(barNotes).toHaveLength(4);
        const chord = g.bars[i % 4]!.chord;
        const chordPcs = new Set(chordNotes(chord).map(pc));
        // Beats 1 and 3 are chord tones; beats 2 and 4 are non-chord major-scale passing notes.
        expect(chordPcs.has(midiAt(barNotes[0]!) % 12)).toBe(true);
        expect(scalePcs.has(midiAt(barNotes[1]!) % 12)).toBe(true);
        expect(chordPcs.has(midiAt(barNotes[1]!) % 12)).toBe(false);
        expect(chordPcs.has(midiAt(barNotes[2]!) % 12)).toBe(true);
        expect(scalePcs.has(midiAt(barNotes[3]!) % 12)).toBe(true);
        expect(chordPcs.has(midiAt(barNotes[3]!) % 12)).toBe(false);
      });
    }

    for (const barNotes of g.runsByDirection.up) {
      for (let i = 1; i < barNotes.length; i++) {
        expect(barNotes[i]!.midi).toBeGreaterThan(barNotes[i - 1]!.midi);
      }
    }
    for (const barNotes of g.runsByDirection.down) {
      for (let i = 1; i < barNotes.length; i++) {
        expect(barNotes[i]!.midi).toBeLessThan(barNotes[i - 1]!.midi);
      }
    }

    // upDown climbs bars 1–4 and descends bars 5–8 with smooth voice-led bar crossings.
    const arch = g.runsByDirection.upDown;
    arch.slice(0, 4).forEach((barNotes) => {
      for (let i = 1; i < barNotes.length; i++) expect(barNotes[i]!.midi).toBeGreaterThan(barNotes[i - 1]!.midi);
    });
    arch.slice(4).forEach((barNotes) => {
      for (let i = 1; i < barNotes.length; i++) expect(barNotes[i]!.midi).toBeLessThan(barNotes[i - 1]!.midi);
    });
    for (let i = 0; i < arch.length; i++) {
      const next = arch[(i + 1) % arch.length]!;
      expect(Math.abs(arch[i]!.at(-1)!.midi - next[0]!.midi)).toBeLessThanOrEqual(3);
    }

    // Transposition & key spelling: A (sharps, frets 4–7), C (frets 7–10), B♭ (flats, frets 5–8).
    const a = soloCapstone(n('A'));
    expect(a.box).toEqual({ minFret: 4, maxFret: 7 });
    expect(a.bars[1]!.chord).toEqual({ root: { letter: 'F', alter: 1 }, id: 'minor' });
    expect(a.bars[3]!.notes.map((x) => x.name)).toContain('G♯');

    const c = soloCapstone(n('C'));
    expect(c.box).toEqual({ minFret: 7, maxFret: 10 });

    const bb = soloCapstone(n('Bb'));
    expect(bb.box).toEqual({ minFret: 5, maxFret: 8 });
    expect(bb.scaleNotes.map((x) => x.name)).toContain('E♭');
    expect(bb.bars[2]!.notes.map((x) => x.name)).toContain('E♭');
  });
});
