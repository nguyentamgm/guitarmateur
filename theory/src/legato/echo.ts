/**
 * Echo the line: the app plays a window of the level's line (`slipWindow`, with no slip), and the
 * learner taps the same notes back on the tab, in order. The app can't hear the hand, so this
 * trains the ear to copy the phrasing; the taps are checked against the written notes. Pure: the
 * caller plays the window through `legatoPlan()`, and the score is kept for the visit only.
 */

/** A tap is the `next` note of the echo, the last one (`done`), or a `wrong` note. */
export type EchoStep = 'next' | 'done' | 'wrong';

/**
 * Judges one tap. `expected` holds the phrase indexes of the window's notes in order (`windowNotes`),
 * `done` how many the learner has echoed so far, `tapped` the phrase index of the note they tapped.
 * Notes are told apart by index, not by pitch: a line often plays the same fret twice. A `wrong` tap
 * leaves `done` alone: the caller keeps the notes already echoed and asks for the same note again.
 */
export function judgeEcho(expected: readonly number[], done: number, tapped: number): EchoStep {
  if (expected[done] !== tapped) return 'wrong';
  return done + 1 >= expected.length ? 'done' : 'next';
}
