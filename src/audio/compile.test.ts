import { describe, expect, it } from 'vitest';
import type { Pitch } from '../music';
import type { Lick, LickNote } from '../lick';
import { compileProgression, type AudioEvent } from './compile';

/** A4 = MIDI 69; octave controls pitch but tests here only care about timing/structure. */
const A = (octave: number): Pitch => ({ letter: 'A', alter: 0, octave });

function note(startBeat: number, durationBeats: number): LickNote {
  return { string: 0, fret: 5, pitch: A(4), startBeat, durationBeats };
}

function lick(lengthBeats: number, starts: number[]): Lick {
  return { lengthBeats, difficulty: 1, notes: starts.map((s) => note(s, 1)) };
}

const plucks = (events: AudioEvent[]) => events.filter((e): e is Extract<AudioEvent, { kind: 'pluck' }> => e.kind === 'pluck');
const clicks = (events: AudioEvent[]) => events.filter((e): e is Extract<AudioEvent, { kind: 'click' }> => e.kind === 'click');

describe('compileProgression', () => {
  it('converts beats to seconds via 60 / tempoBpm', () => {
    const l = lick(4, [0, 2]);
    for (const [bpm, secPerBeat] of [
      [60, 1],
      [120, 0.5],
      [90, 60 / 90],
    ] as const) {
      const { events } = compileProgression([l], { tempoBpm: bpm, metronome: false });
      const p = plucks(events);
      expect(p[0]!.timeSec).toBeCloseTo(0);
      expect(p[1]!.timeSec).toBeCloseTo(2 * secPerBeat);
      expect(p[1]!.durationSec).toBeCloseTo(secPerBeat); // 1 beat
    }
  });

  it('count-in prepends exactly one bar (4 clicks) and shifts the music back a bar', () => {
    const l = lick(4, [0]);
    const { events } = compileProgression([l], { tempoBpm: 60, countIn: true, metronome: false });
    const c = clicks(events);
    expect(c).toHaveLength(4);
    expect(c.map((e) => e.timeSec)).toEqual([0, 1, 2, 3]);
    expect(c[0]!.accented).toBe(true);
    expect(c.slice(1).every((e) => !e.accented)).toBe(true);
    expect(c.map((e) => e.countInBeat)).toEqual([1, 2, 3, 4]);
    // The single note now starts at beat 4 (after the count-in bar).
    expect(plucks(events)[0]!.timeSec).toBeCloseTo(4);
  });

  it('metronome emits one click per beat, accented on each downbeat', () => {
    const two = [lick(4, [0]), lick(4, [0])]; // two 1-bar chords = 8 beats
    const { events } = compileProgression(two, { tempoBpm: 60 });
    const c = clicks(events);
    expect(c).toHaveLength(8);
    expect(c.map((e) => e.accented)).toEqual([true, false, false, false, true, false, false, false]);
  });

  it('numbers each downbeat with its bar (a 2-bar chord counts twice), none on the count-in', () => {
    const chords = [lick(8, [0]), lick(4, [0])]; // a 2-bar chord, then a 1-bar chord
    const c = clicks(compileProgression(chords, { tempoBpm: 60, countIn: true }).events);
    expect(c.filter((e) => e.bar !== undefined).map((e) => [e.timeSec, e.bar])).toEqual([
      [4, 0],
      [8, 1],
      [12, 2],
    ]);
    expect(c.filter((e) => e.timeSec >= 4).every((e) => e.countInBeat === undefined)).toBe(true);
  });

  it('lays chords end-to-end; a 2-bar chord occupies 8 beats', () => {
    const prog = [lick(8, [0, 4]), lick(4, [0])]; // 2-bar chord, then 1-bar chord
    const { events, musicDurationSec, totalDurationSec } = compileProgression(prog, { tempoBpm: 60, metronome: false });
    const p = plucks(events);
    // entry 0 notes at beats 0 and 4; entry 1's note starts at beat 8 (after the 2-bar chord).
    expect(p.map((e) => [e.entryIndex, e.timeSec])).toEqual([
      [0, 0],
      [0, 4],
      [1, 8],
    ]);
    expect(musicDurationSec).toBeCloseTo(12);
    expect(totalDurationSec).toBeCloseTo(12);
  });

  it('loop wraps seamlessly: first note of a repeat is one music-length after the previous pass', () => {
    const l = lick(4, [0]);
    const { events, musicDurationSec } = compileProgression([l], { tempoBpm: 120, metronome: false, repeats: 2 });
    const p = plucks(events);
    expect(p).toHaveLength(2);
    expect(p[1]!.timeSec - p[0]!.timeSec).toBeCloseTo(musicDurationSec);
  });

  it('returns events sorted ascending by time', () => {
    const { events } = compileProgression([lick(4, [0, 1, 2, 3])], { tempoBpm: 100 });
    for (let i = 1; i < events.length; i++) {
      expect(events[i]!.timeSec).toBeGreaterThanOrEqual(events[i - 1]!.timeSec);
    }
  });
});

describe("swing feel", () => {
  it("swing=0 produces straight 8ths (no offset)", () => {
    const l = lick(4, [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5]);
    const { events } = compileProgression([l], { tempoBpm: 60, metronome: false, swing: 0 });
    const p = plucks(events);
    // Straight 8ths at 0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5
    expect(p.map((e) => e.timeSec)).toEqual([
      0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5
    ]);
  });

  it("swing=1 delays off-beat 8ths by 1/6 of a beat", () => {
    const l = lick(4, [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5]);
    const { events } = compileProgression([l], { tempoBpm: 60, metronome: false, swing: 1 });
    const p = plucks(events);
    // On-beat: 0, 1, 2, 3
    // Off-beat (&): 0.5 → 0.667, 1.5 → 1.667, 2.5 → 2.667, 3.5 → 3.667
    const expected = [0, 2 / 3, 1, 1 + 2 / 3, 2, 2 + 2 / 3, 3, 3 + 2 / 3];
    for (let i = 0; i < p.length; i++) {
      expect(p[i]!.timeSec).toBeCloseTo(expected[i]!);
    }
  });

  it("swing=0.5 applies half the offset", () => {
    const l = lick(4, [0.5]);
    const { events } = compileProgression([l], { tempoBpm: 60, metronome: false, swing: 0.5 });
    // 0.5 + 0.5 * (1/6) = 0.5 + 0.0833 = 0.5833
    expect(plucks(events)[0]!.timeSec).toBeCloseTo(0.5 + 0.5 * (1 / 6));
  });

  it("swing does not affect on-beat notes", () => {
    const l = lick(4, [0, 1, 2, 3]);
    const { events } = compileProgression([l], { tempoBpm: 60, metronome: false, swing: 1 });
    const p = plucks(events);
    expect(p[0]!.timeSec).toBeCloseTo(0);
    expect(p[1]!.timeSec).toBeCloseTo(1);
    expect(p[2]!.timeSec).toBeCloseTo(2);
    expect(p[3]!.timeSec).toBeCloseTo(3);
  });

  it("swing does not affect click/metronome events", () => {
    const l = lick(4, [0, 0.5]);
    const { events } = compileProgression([l], { tempoBpm: 60, swing: 1 });
    const c = clicks(events);
    // Clicks should still be at integer beat positions
    for (const click of c) {
      expect(click.timeSec).toBe(Math.round(click.timeSec));
    }
  });

  it('carries each note technique through to the audio event', () => {
    const l: Lick = {
      lengthBeats: 4,
      difficulty: 3,
      notes: [
        { ...note(0, 1), pitch: A(3) },
        { ...note(1, 1), pitch: A(4), technique: 'bendFull' },
        { ...note(2, 1), pitch: A(4), technique: 'hammer' },
      ],
    };
    const p = plucks(compileProgression([l], { tempoBpm: 60, metronome: false }).events);
    expect(p.map((e) => e.technique)).toEqual([undefined, 'bendFull', 'hammer']);
  });

  it('gives every note but the first a fromMidi to glide from', () => {
    const l: Lick = {
      lengthBeats: 4,
      difficulty: 1,
      notes: [
        { ...note(0, 1), pitch: A(3) },
        { ...note(1, 1), pitch: A(4) },
        { ...note(2, 1), pitch: A(5) },
      ],
    };
    const p = plucks(compileProgression([l], { tempoBpm: 60, metronome: false }).events);
    expect(p[0]!.fromMidi).toBeUndefined();
    expect(p[1]!.fromMidi).toBe(p[0]!.midi);
    expect(p[2]!.fromMidi).toBe(p[1]!.midi);
  });

  it('never glides across a chord change — each lick starts fresh', () => {
    const l = lick(4, [0, 1]);
    const p = plucks(compileProgression([l, l], { tempoBpm: 60, metronome: false }).events);
    const firstOfEachLick = p.filter((e) => e.noteIndex === 0);
    expect(firstOfEachLick).toHaveLength(2);
    for (const e of firstOfEachLick) expect(e.fromMidi).toBeUndefined();
  });

  it('swing does not delay off-beat 16th notes', () => {
    const l: Lick = {
      lengthBeats: 4,
      difficulty: 1,
      notes: [
        note(0.5, 0.25),
        note(0.75, 0.25),
        note(1.5, 0.25),
        note(1.75, 0.25),
      ],
    };
    const p = plucks(compileProgression([l], { tempoBpm: 60, metronome: false, swing: 1 }).events);
    expect(p[0]!.timeSec).toBeCloseTo(0.5);
    expect(p[1]!.timeSec).toBeCloseTo(0.75);
    expect(p[2]!.timeSec).toBeCloseTo(1.5);
    expect(p[3]!.timeSec).toBeCloseTo(1.75);
  });

  it('swing still delays an off-beat 8th', () => {
    const l: Lick = { lengthBeats: 4, difficulty: 1, notes: [note(0.5, 0.5)] };
    const p = plucks(compileProgression([l], { tempoBpm: 60, metronome: false, swing: 1 }).events);
    expect(p[0]!.timeSec).toBeCloseTo(2 / 3);
  });

  it('does not re-swing the 8th that closes a notated shuffle unit', () => {
    // Two dotted-quarter + 8th shuffle units (rhythm.ts shuffleUnit): the 3:1 long-short boogie
    // is already notated, so the closing 8ths at 1.5 and 3.5 must keep their notated time even
    // with the Swing toggle on — otherwise the 3:1 feel would collapse into a 5:1 lurch.
    const l: Lick = {
      lengthBeats: 4,
      difficulty: 3,
      notes: [note(0, 1.5), note(1.5, 0.5), note(2, 1.5), note(3.5, 0.5)],
    };
    const p = plucks(compileProgression([l], { tempoBpm: 60, metronome: false, swing: 1 }).events);
    expect(p.map((e) => e.timeSec)).toEqual([0, 1.5, 2, 3.5]);
  });

  it('keeps shuffle-unit 8ths notated per-note across a 2-bar lick', () => {
    // The guard is per-note, so a second-bar shuffle unit's closing 8th at 5.5 stays notated too.
    const l: Lick = {
      lengthBeats: 8,
      difficulty: 3,
      notes: [
        note(0, 1.5), note(1.5, 0.5), note(2, 1.5), note(3.5, 0.5),
        note(4, 1.5), note(5.5, 0.5), note(6, 1.5), note(7.5, 0.5),
      ],
    };
    const p = plucks(compileProgression([l], { tempoBpm: 60, metronome: false, swing: 1 }).events);
    expect(p.map((e) => e.timeSec)).toEqual([0, 1.5, 2, 3.5, 4, 5.5, 6, 7.5]);
  });

  it('still swings an off-beat 8th that does not close a shuffle unit', () => {
    // The previous note is a dotted quarter but is NOT 1.5 beats before this 8th (gap is 2.5),
    // so this is not a shuffle unit and the swing offset must still apply.
    const l: Lick = { lengthBeats: 4, difficulty: 1, notes: [note(0, 1.5), note(2.5, 0.5)] };
    const p = plucks(compileProgression([l], { tempoBpm: 60, metronome: false, swing: 1 }).events);
    expect(p[1]!.timeSec).toBeCloseTo(2.5 + 1 / 6);
  });

  it('repeats restate fromMidi identically on every pass', () => {
    const l = lick(4, [0, 1]);
    const p = plucks(
      compileProgression([l], { tempoBpm: 60, metronome: false, repeats: 2 }).events,
    );
    expect(p).toHaveLength(4);
    expect(p[1]!.fromMidi).toBe(p[0]!.midi);
    expect(p[3]!.fromMidi).toBe(p[2]!.midi);
  });

  it('schedules backing chords per bar when chords are given, swinging with swing feel', () => {
    const aMinor = { tonic: { letter: 'A', alter: 0 }, quality: 'm' } as const;
    const dMinor = { tonic: { letter: 'D', alter: 0 }, quality: 'm' } as const;
    // 2-bar Am followed by 1-bar Dm
    const prog = [lick(8, [0]), lick(4, [0])];
    const { events } = compileProgression(prog, {
      tempoBpm: 60,
      metronome: false,
      swing: 1,
      chords: [aMinor, dMinor],
    });
    const backings = events.filter((e): e is Extract<AudioEvent, { kind: 'backing' }> => e.kind === 'backing');
    // Shuffle style plays 2 notes (bass + boogie fifth/sixth) on every eighth (8 eighths per bar * 3 bars = 48 notes)
    expect(backings).toHaveLength(3 * 8 * 2);
    // Bar 0 and Bar 1 have A bass (MIDI 45); Bar 2 (at 8s) has D bass (MIDI 50)
    expect(backings.filter((e) => e.timeSec === 0).map((e) => e.midi)).toContain(45);
    expect(backings.filter((e) => e.timeSec === 4).map((e) => e.midi)).toContain(45);
    expect(backings.filter((e) => e.timeSec === 8).map((e) => e.midi)).toContain(50);
    // Off-beat eighth (eighth 1) is swung to 2/3 s
    expect(backings.some((e) => Math.abs(e.timeSec - 2 / 3) < 1e-6)).toBe(true);
  });

  it('plays a drum groove under the chords, swung with them, and none when drums are off', () => {
    const aMinor = { tonic: { letter: 'A', alter: 0 }, quality: 'm' } as const;
    const opts = { tempoBpm: 60, metronome: false, swing: 1, chords: [aMinor] };
    const drums = compileProgression([lick(4, [0])], opts).events.filter((e) => e.kind === 'drum');
    const at = (sec: number) => drums.filter((e) => Math.abs(e.timeSec - sec) < 1e-6).map((e) => e.kind === 'drum' && e.piece);
    expect(at(0)).toContain('kick');
    expect(at(1)).toContain('snare');
    // The hi-hat on the "and" of 1 is swung to 2/3 s, like the chords.
    expect(at(2 / 3)).toContain('hat');
    expect(at(0.5)).toEqual([]);
    expect(compileProgression([lick(4, [0])], { ...opts, drums: false }).events.some((e) => e.kind === 'drum')).toBe(false);
  });
});
