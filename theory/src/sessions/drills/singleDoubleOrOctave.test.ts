import { singleDoubleOrOctave } from './singleDoubleOrOctave';

it('keeps the melody the same for single notes, fourths and octaves, including on the slower replay', () => {
  for (const [pick, answer, intervals] of [
    [0, 'single', [0]],
    [0.5, 'doubleStop', [0, 5]],
    [0.9, 'octave', [0, 12]],
  ] as const) {
    const values = [pick, 0]; // Keep the examples in A.
    const question = singleDoubleOrOctave.next(() => values.shift()!);
    expect(question.answer).toBe(answer);
    expect(question.detail).toBe('A');
    expect(question.sound.bpm).toBe(88);
    expect(question.sound.events.map((event) => event.midis)).toEqual(
      [45, 48, 50, 52].map((midi) => intervals.map((interval) => midi + interval)),
    );
    expect(question.compare).toEqual({ bpm: 64, events: question.sound.events });
  }
});

it('supports A, E and G with per-key Hear first previews', () => {
  expect(singleDoubleOrOctave.keys).toEqual(['A', 'E', 'G']);

  const inG = singleDoubleOrOctave.next(() => 0.5, undefined, { key: 'G' });
  expect(inG).toMatchObject({ answer: 'doubleStop', detail: 'G' });
  expect(inG.sound.events.map((event) => event.midis)).toEqual([
    [43, 48],
    [46, 51],
    [48, 53],
    [50, 55],
  ]);

  const eExamples = singleDoubleOrOctave.examplesFor?.('E');
  expect(Object.keys(eExamples ?? {})).toEqual(['single', 'doubleStop', 'octave']);
  expect(eExamples!.single!.events[0]).toMatchObject({ midis: [40] });
  expect(eExamples!.doubleStop!.events[0]).toMatchObject({ midis: [40, 45] });
  expect(eExamples!.octave!.events[0]).toMatchObject({ midis: [40, 52] });
  expect(singleDoubleOrOctave.examplesFor?.(undefined)).toEqual(singleDoubleOrOctave.examples);
});
