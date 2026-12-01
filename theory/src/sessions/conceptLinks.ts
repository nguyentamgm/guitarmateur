/**
 * Per-session concept links shown in the hero of each session page.
 * Every `id` resolves to `/theory/concepts#<id>` (`CONCEPT_GLOSSARY`), and
 * every `session` / `practiceIn` slug resolves to a session in `SESSIONS`.
 */

export type ConceptRole =
  | { readonly kind: 'taughtHere'; readonly practiceIn?: string }
  | { readonly kind: 'review'; readonly session: string }
  | { readonly kind: 'deepen'; readonly session: string }
  | { readonly kind: 'lookup' };

export interface SessionConceptRef {
  readonly id: string;
  readonly role: ConceptRole;
}

export const SESSION_CONCEPT_LINKS: Readonly<Record<string, readonly SessionConceptRef[]>> = {
  'major-or-minor': [
    { id: 'note', role: { kind: 'taughtHere' } },
    { id: 'standard-tuning', role: { kind: 'taughtHere' } },
    { id: 'open-string', role: { kind: 'taughtHere' } },
    { id: 'muted-mark', role: { kind: 'taughtHere' } },
    { id: 'triad', role: { kind: 'taughtHere', practiceIn: 'chord-family' } },
    { id: 'sus-chord', role: { kind: 'lookup' } },
    { id: 'tab', role: { kind: 'deepen', session: 'minor-pentatonic-box' } },
    { id: 'roman-numerals', role: { kind: 'deepen', session: 'chord-family' } },
    { id: 'root', role: { kind: 'deepen', session: 'find-the-root' } },
  ],
  'beat-and-bar': [
    { id: 'bpm', role: { kind: 'taughtHere' } },
    { id: 'strong-beat', role: { kind: 'taughtHere' } },
    { id: 'note-values', role: { kind: 'taughtHere', practiceIn: 'chord-changes' } },
    { id: 'muted-mark', role: { kind: 'review', session: 'major-or-minor' } },
    { id: 'open-string', role: { kind: 'review', session: 'major-or-minor' } },
    { id: 'roman-numerals', role: { kind: 'deepen', session: 'chord-family' } },
  ],
  'find-the-root': [
    { id: 'root', role: { kind: 'taughtHere' } },
    { id: 'semitone', role: { kind: 'taughtHere' } },
    { id: 'enharmonic', role: { kind: 'taughtHere' } },
    { id: 'strong-beat', role: { kind: 'review', session: 'beat-and-bar' } },
  ],
  'melody-by-ear': [
    { id: 'interval', role: { kind: 'taughtHere', practiceIn: 'octave-shapes' } },
    { id: 'scale-degree', role: { kind: 'taughtHere' } },
    { id: 'open-string', role: { kind: 'review', session: 'major-or-minor' } },
    { id: 'semitone', role: { kind: 'review', session: 'find-the-root' } },
  ],
  'chord-family': [
    { id: 'triad', role: { kind: 'taughtHere' } },
    { id: 'roman-numerals', role: { kind: 'taughtHere' } },
    { id: 'scale-degree', role: { kind: 'review', session: 'melody-by-ear' } },
    { id: 'interval', role: { kind: 'review', session: 'melody-by-ear' } },
    { id: 'diminished-chord', role: { kind: 'lookup' } },
  ],
  'chord-changes': [
    { id: 'strum-counting', role: { kind: 'taughtHere' } },
    { id: 'note-values', role: { kind: 'taughtHere' } },
    { id: 'tie', role: { kind: 'lookup' } },
    { id: 'strong-beat', role: { kind: 'review', session: 'beat-and-bar' } },
  ],
  'one-four-five': [
    { id: 'roman-numerals', role: { kind: 'review', session: 'chord-family' } },
    { id: 'root', role: { kind: 'review', session: 'find-the-root' } },
    { id: 'strong-beat', role: { kind: 'review', session: 'beat-and-bar' } },
  ],
  'first-song': [
    { id: 'chord-tone', role: { kind: 'taughtHere', practiceIn: 'chord-tones-in-the-box' } },
    { id: 'chord-degree', role: { kind: 'taughtHere', practiceIn: 'chord-tones-in-the-box' } },
    { id: 'scale-degree', role: { kind: 'review', session: 'melody-by-ear' } },
    { id: 'strong-beat', role: { kind: 'review', session: 'beat-and-bar' } },
    { id: 'roman-numerals', role: { kind: 'review', session: 'chord-family' } },
  ],
  'change-key': [
    { id: 'capo', role: { kind: 'taughtHere' } },
    { id: 'roman-numerals', role: { kind: 'review', session: 'chord-family' } },
    { id: 'semitone', role: { kind: 'review', session: 'find-the-root' } },
    { id: 'barre', role: { kind: 'deepen', session: 'barre-chords' } },
  ],
  'the-six-chord': [
    { id: 'roman-numerals', role: { kind: 'review', session: 'chord-family' } },
    { id: 'triad', role: { kind: 'review', session: 'chord-family' } },
    { id: 'barre', role: { kind: 'deepen', session: 'barre-chords' } },
  ],
  'minor-keys': [
    { id: 'relative-minor', role: { kind: 'taughtHere' } },
    { id: 'harmonic-minor', role: { kind: 'taughtHere' } },
    { id: 'leading-tone', role: { kind: 'taughtHere' } },
    { id: 'barre', role: { kind: 'deepen', session: 'barre-chords' } },
  ],
  'seventh-chords': [
    { id: 'seventh-chord', role: { kind: 'taughtHere' } },
    { id: 'harmonic-tension', role: { kind: 'taughtHere' } },
    { id: 'leading-tone', role: { kind: 'review', session: 'minor-keys' } },
    { id: 'two-five-one', role: { kind: 'deepen', session: 'guide-tones' } },
  ],
  'three-four': [
    { id: 'time-signature', role: { kind: 'taughtHere' } },
    { id: 'pickup', role: { kind: 'taughtHere' } },
    { id: 'strong-beat', role: { kind: 'review', session: 'beat-and-bar' } },
    { id: 'strum-counting', role: { kind: 'review', session: 'chord-changes' } },
  ],
  'barre-chords': [
    { id: 'barre', role: { kind: 'taughtHere' } },
    { id: 'enharmonic', role: { kind: 'review', session: 'find-the-root' } },
    { id: 'capo', role: { kind: 'review', session: 'change-key' } },
  ],
  'outside-chords': [
    { id: 'modal-interchange', role: { kind: 'taughtHere' } },
    { id: 'secondary-dominant', role: { kind: 'taughtHere' } },
    { id: 'five-of-six', role: { kind: 'taughtHere' } },
    { id: 'leading-tone', role: { kind: 'review', session: 'minor-keys' } },
  ],
  'new-song': [
    { id: 'root', role: { kind: 'review', session: 'find-the-root' } },
    { id: 'time-signature', role: { kind: 'review', session: 'three-four' } },
    { id: 'roman-numerals', role: { kind: 'review', session: 'chord-family' } },
    { id: 'capo', role: { kind: 'review', session: 'change-key' } },
    { id: 'modal-interchange', role: { kind: 'review', session: 'outside-chords' } },
    { id: 'five-of-six', role: { kind: 'review', session: 'outside-chords' } },
  ],
  'minor-pentatonic-box': [
    { id: 'tab', role: { kind: 'taughtHere' } },
    { id: 'pentatonic-boxes', role: { kind: 'taughtHere', practiceIn: 'five-boxes-and-sequences' } },
    { id: 'scale-degree', role: { kind: 'review', session: 'melody-by-ear' } },
    { id: 'chord-degree', role: { kind: 'review', session: 'first-song' } },
    { id: 'note-values', role: { kind: 'review', session: 'chord-changes' } },
  ],
  'pentatonic-keys-and-modes': [
    { id: 'mode', role: { kind: 'taughtHere' } },
    { id: 'relative-minor', role: { kind: 'review', session: 'minor-keys' } },
    { id: 'pentatonic-boxes', role: { kind: 'review', session: 'minor-pentatonic-box' } },
    { id: 'harmonic-tension', role: { kind: 'review', session: 'seventh-chords' } },
    { id: 'chord-tone', role: { kind: 'review', session: 'first-song' } },
  ],
  'octave-shapes': [
    { id: 'interval', role: { kind: 'review', session: 'melody-by-ear' } },
    { id: 'semitone', role: { kind: 'review', session: 'find-the-root' } },
    { id: 'enharmonic', role: { kind: 'review', session: 'find-the-root' } },
  ],
  'five-boxes-and-sequences': [
    { id: 'pentatonic-boxes', role: { kind: 'taughtHere' } },
    { id: 'tab', role: { kind: 'review', session: 'minor-pentatonic-box' } },
  ],
  'shuffle-and-twelve-bar': [
    { id: 'seventh-chord', role: { kind: 'review', session: 'seventh-chords' } },
    { id: 'roman-numerals', role: { kind: 'review', session: 'chord-family' } },
    { id: 'note-values', role: { kind: 'review', session: 'chord-changes' } },
    { id: 'strong-beat', role: { kind: 'review', session: 'beat-and-bar' } },
  ],
  'the-blue-note': [
    { id: 'blues-scale', role: { kind: 'taughtHere' } },
    { id: 'harmonic-tension', role: { kind: 'review', session: 'seventh-chords' } },
    { id: 'semitone', role: { kind: 'review', session: 'find-the-root' } },
  ],
  'bends-and-vibrato': [
    { id: 'bend', role: { kind: 'taughtHere' } },
    { id: 'vibrato', role: { kind: 'taughtHere' } },
    { id: 'scale-degree', role: { kind: 'review', session: 'melody-by-ear' } },
  ],
  'legato-and-slides': [
    { id: 'legato', role: { kind: 'taughtHere' } },
    { id: 'tapping', role: { kind: 'lookup' } },
    { id: 'tab', role: { kind: 'review', session: 'minor-pentatonic-box' } },
  ],
  'first-blues-licks': [
    { id: 'rest', role: { kind: 'taughtHere' } },
    { id: 'tie', role: { kind: 'taughtHere' } },
    { id: 'syncopation', role: { kind: 'taughtHere' } },
    { id: 'note-values', role: { kind: 'review', session: 'chord-changes' } },
    { id: 'legato', role: { kind: 'review', session: 'legato-and-slides' } },
    { id: 'bend', role: { kind: 'review', session: 'bends-and-vibrato' } },
  ],
  'power-chords-and-palm-mute': [
    { id: 'power-chord', role: { kind: 'taughtHere' } },
    { id: 'palm-mute', role: { kind: 'taughtHere' } },
    { id: 'chug', role: { kind: 'taughtHere' } },
    { id: 'distortion', role: { kind: 'taughtHere' } },
    { id: 'rest', role: { kind: 'review', session: 'first-blues-licks' } },
    { id: 'interval', role: { kind: 'review', session: 'melody-by-ear' } },
  ],
  'double-stops-and-boogie': [
    { id: 'double-stop', role: { kind: 'taughtHere' } },
    { id: 'interval', role: { kind: 'review', session: 'melody-by-ear' } },
    { id: 'root', role: { kind: 'review', session: 'find-the-root' } },
  ],
  'chord-tones-in-the-box': [
    { id: 'chord-tone', role: { kind: 'review', session: 'first-song' } },
    { id: 'chord-degree', role: { kind: 'review', session: 'first-song' } },
    { id: 'scale-degree', role: { kind: 'review', session: 'melody-by-ear' } },
    { id: 'harmonic-tension', role: { kind: 'review', session: 'seventh-chords' } },
    { id: 'interval', role: { kind: 'review', session: 'melody-by-ear' } },
  ],
  'guide-tones': [
    { id: 'two-five-one', role: { kind: 'taughtHere' } },
    { id: 'chord-tone', role: { kind: 'review', session: 'first-song' } },
    { id: 'chord-degree', role: { kind: 'review', session: 'first-song' } },
    { id: 'seventh-chord', role: { kind: 'review', session: 'seventh-chords' } },
    { id: 'leading-tone', role: { kind: 'review', session: 'minor-keys' } },
  ],
  'phrasing-and-motifs': [
    { id: 'motif', role: { kind: 'taughtHere' } },
    { id: 'rest', role: { kind: 'review', session: 'first-blues-licks' } },
    { id: 'chord-tone', role: { kind: 'review', session: 'first-song' } },
  ],
  'three-notes-per-string': [
    { id: 'three-notes-per-string', role: { kind: 'taughtHere' } },
    { id: 'key-signature', role: { kind: 'taughtHere' } },
    { id: 'enharmonic', role: { kind: 'review', session: 'find-the-root' } },
    { id: 'note-values', role: { kind: 'review', session: 'chord-changes' } },
    { id: 'relative-minor', role: { kind: 'review', session: 'minor-keys' } },
  ],
  'your-first-solo': [
    { id: 'root', role: { kind: 'review', session: 'find-the-root' } },
    { id: 'mode', role: { kind: 'review', session: 'pentatonic-keys-and-modes' } },
    { id: 'chord-tone', role: { kind: 'review', session: 'first-song' } },
    { id: 'two-five-one', role: { kind: 'review', session: 'guide-tones' } },
    { id: 'motif', role: { kind: 'review', session: 'phrasing-and-motifs' } },
    { id: 'rest', role: { kind: 'review', session: 'first-blues-licks' } },
  ],
};
