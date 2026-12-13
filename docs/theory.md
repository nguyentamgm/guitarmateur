# Theory — conventions

Theory is a separate app in this repo: guided ear-and-chord sessions plus visual, animated
music-theory reference lessons for electric guitar, served at `/theory`. It shares tooling (Vite,
TypeScript, Vitest, ESLint, CI) with the practice app in `src/`, never imports it, and shares code
with it only through `shared/` (`@shared/…`, see [`architecture.md`](architecture.md#shared-code-shared)).
What to teach: [`theory-knowledge/`](theory-knowledge/README.md).
Sessions are described in [`theory-sessions.md`](theory-sessions.md).

## Layout

```
theory/
└─ src/
   ├─ core/              pure TypeScript, unit-tested
   │  ├─ music/          → shared/core/music: spelled pitches, intervals, scales, chords, keys, numerals
   │  ├─ fretboard/      neck grid, octave shapes, positions (boxes, 3-notes-per-string)
   │  ├─ rhythm/         → shared/core/rhythm: BPM, note lengths in cells, counting, strum patterns
   │  └─ audio/          → shared/core/audio: string and click synths, player, backings, sequencer
   ├─ platform/          browser APIs behind a safe wrapper: `browserStorage()` (localStorage), `browserLanguages()`
   ├─ i18n/              languages (en default), UI strings, `fill()`, copy-shape test helpers
   ├─ lessons/           one folder per lesson: steps + concept IDs, copy.en.ts, copy.vi.ts,
   │                     scenes.ts (pure scene data derived from core), registry in index.ts
   ├─ sessions/          sessions: paths, stages, parts, copy.en.ts, copy.vi.ts, registry in index.ts
   ├─ arpeggios/         arpeggio practice: one folder per exercise, registry in index.ts
   ├─ legato/            legato practice: one folder per exercise (3 levels, a line built from core),
   │                     registry in index.ts; see "Legato practice" below
   ├─ ui/                React: App, router, Fretboard, pages, lessons/<Lesson>Scene.tsx,
   │                     sessions/ (session blocks, check, done, settings bar); theory.css
   │                     (the generic look and controls come from shared/ui, see below)
   └─ main.tsx           entry of theory/index.html
```

Theory is a second Vite page: `theory/index.html` builds to `dist/theory/index.html`. Routes are
`/theory` (the path), `/theory/library` (reference: all lessons), `/theory/s/<slug>` (a session),
`/theory/<slug>` (a lesson), `/theory/arpeggios` (arpeggio practice, a main-menu section next to Theory)
and `/theory/legato` (legato practice, the section after Arpeggios; one exercise at `/theory/legato/<slug>`); `vercel.json` (production, rewrite destination `/theory`:
with `cleanUrls`, a destination ending in `.html` is not served) and the `theory-routes`
plugin in `vite.config.ts` (dev, preview) serve the Theory page for every `/theory/*` path. The
site-wide service worker (`public/sw.js`) falls back to the cached `/theory` shell offline.

## Import rules (enforced by ESLint)

```
ui → sessions → lessons → core/fretboard → core/music
 │       │         │      core/audio (→ core/music allowed)
 │       │         │      core/rhythm (imports nothing in Theory)
 └───────┴─────────┴────→ i18n ──→ platform (imports nothing in Theory)
 └───────────────────────────────→ platform
```

- `theory/` never imports from `src/`, and `src/` never imports from `theory/`. Both may import
  `shared/` as `@shared/…`; `shared/` imports neither.
- `core/music` imports nothing else in Theory. `core/fretboard` imports only `core/music` (and
  `@shared/core`, for string numbering).
- `core/` never imports React, `lessons/`, `ui/` or `platform/`: it stays pure.
- `core/music`, `core/rhythm` and `core/audio` live in `shared/core/` (shared with the practice
  app); Theory's folders only re-export them, so imports such as `'../core/music'` are unchanged.
  So do `ui/useClock.ts` and `ui/useBacking.ts` (`shared/ui/`, the player passed in by Theory's
  wrappers). A change there is a change to both apps.
- `platform/` is the only code that touches localStorage (`browserStorage()`, never throws); `i18n`
  and `ui` use it, and it imports nothing else in Theory.
- `lessons/` is data: core and i18n only, never React or `ui/`.
- Every user-facing string in `ui/**/*.tsx` comes from `i18n` or lesson copy (ESLint rejects
  literal JSX text and literal `aria-label`/`title`/`alt`).
- `tsconfig.theory.json` typechecks `theory/src`; Vitest picks up `theory/**/*.test.ts`.
- The look is shared with the practice app: `main.tsx` imports `@shared/ui/tokens.css`, `base.css`
  and `controls.css` before `ui/theory.css`, and `ui/controls.tsx` re-exports the shared `Button`,
  `Chip`, `ChipGroup`, `OnOff` and `Slider` next to Theory's own `Tempo` and `KeyFinder` (the
  shared `KeyPicker` with Theory's spelling and `homeFret()` on string 6). The neck is shared too: `ui/Fretboard.tsx` wraps `@shared/ui/Fretboard` with Theory's player, and
  `ui/geometry.ts` / `ui/PositionFrame.tsx` re-export the shared ones (it also takes `leftHanded`
  and `stringNames`, unused by the lessons so far). A new
  generic control or token goes in `shared/ui/`; what only Theory draws stays in `theory.css`.

## Music invariants

- **Spelled notes only.** Notes are letter + accidental (`parseNote('Bb')`), never a bare pitch
  class. F minor shows B♭; C°7 shows B𝄫. Pitch classes are for comparison only.
- **Progressions come from the core:** `PROGRESSIONS` / `progression()` give the chords and numerals of a
  progression in any key, `twoFive()` the ii–V into a chord. Never type a list of chord names.
- **Key names come from the core:** `MAJOR_KEY_TONICS` / `majorKeyTonic()` and
  `MINOR_KEY_TONICS` / `minorKeyTonic()` (no double accidentals, fewest accidentals; F♯ major
  over G♭, E♭ minor over D♯). Do not hand-type lists of keys.
- **Formulas are degree labels** (`'1'`, `'b3'`, `'#5'`, `'bb7'`, `'9'`), the same notation as the
  knowledge base, converted by `interval()`.
- **No shape tables.** Boxes and positions come from `positions()`, practice orders (groups of
  3, 4, skips) from `sequence()`, open chords from `openVoicing()`, stacked triads from
  `triadShape()`, barre chords from `barreVoicing()` (the open E or A voicing moved up; every place a chord can go from `barreOptions()`, the loop with least travel from `closestPath()`, which also takes an accessor to find a melody line by pitch). `openVoicing()` is a
  small search: essential tones (`essentialDegrees()`), fewest fretted notes, optional `bass` for
  inversions. Label chord tones with `chordToneDegree()` so a 9 or 11 keeps its name. Never hand-type frets or tab of a scale or chord into lesson
  data; derive them.
- **String numbering is guitar numbering:** 1 = high E (top line of tab), 6 = low E.
- When the book and the knowledge base disagree, the knowledge base wins (see its errata).

## Audio

- `pluckSamples()` is pure and deterministic (seeded noise); tune the sound there, with tests.
- `createPlayer()` makes its `AudioContext` on the first `pluck()` or `click()`. Call it only
  from a user gesture. Audio failures are swallowed: a lesson must work silently.
- `pluck(midi, delay, length, glide)` damps the note after `length` seconds; `mute(midi, delay)` is
  a palm-muted chug (`pluckSamples({ muted: true })`, K6.5); `click(accent, delay)` is the
  metronome (`clickSamples()` is pure, like `pluckSamples()`).
- A `glide` (`bend`, `bendRelease`, `legato`, `slide`, `vibrato` in `core/audio/glide.ts`) moves
  the pitch of the same plucked sound through `playbackRate`: a hammer-on, pull-off or slide is
  never picked again. `semisAt()` reads the same points, so `ui/PitchCurve.tsx` draws what is heard.
- Swing is a delay, not a different grid: a clock steps in straight eighths and adds
  `swingDelay(eighth, swing, bpm)` to each off-beat (`core/rhythm`, K1.5).
- A backing track is `ui/useBacking.ts` over `backingAt(chord, style, eighth)` from
  `core/audio/backing.ts` (styles `shuffle`, `strum`, `rock`, `comp`; `bassMidi()` and `chordMidis()`
  voice it). Its `onEighth` callback gets the same swung delay, so a melody over it stays in time.
  Do not write a per-lesson backing. `useBacking(…, loop = false)` plays the form once (a recorded take, K7.6).
  A bar may carry `midis` (its voicing, low to high) for a strum, comp or rock backing.
  `useStrumLoop(views, bpm)` strums a loop of drawn chord shapes, one bar each (`/theory/barre`, `/theory/keys`).
  `BarGrid` takes optional `marks` per bar (a short text, good or not, and a spoken description).
- Anything that plays in time uses `ui/useClock.ts`: it hands each step to the player ahead of
  time with its exact delay, so timer jitter moves only the cursor, never the sound. `useSequence`
  stays for short demos where a few ms do not matter.

## Languages

- **English is the primary language and the fallback.** With nothing stored, the browser's
  languages decide (`vi-VN` → Vietnamese, anything unknown → English); the EN/VI switch changes it.
- **One language setting for both apps:** `localStorage` key `gm.lang`, read and written by Theory
  (`i18n/lang.ts`) and the practice app (`src/state/persistence.ts`) through
  `shared/i18n/language.ts`. It is written only when the language changes; each app follows a
  change made in another tab (`storage` event). On a first load without it, the old choice is
  carried over: Theory's old `theory.lang` first (only ever stored on an explicit choice), then the
  practice app's `guitarmateur-state.language`. Both apps detect the browser's language the same way.
- Slugs and code are English. Copy is written in English first, then Vietnamese.

## Progress

- Quiz scores are stored under `theory.progress` (never the practice app's key) by `ui/progress.ts`:
  one record per quiz in `QUIZZES` (lesson slug + step), pure `recordAnswer()`,
  and a storage boundary that never throws and drops broken records.
- A quiz scene keeps its score with `useQuizScore(id)` (`ui/useQuizScore.ts`): `settle(right)`
  counts one question once, in the score shown for this visit and in stored progress together.
  A new quiz adds its entry to `QUIZZES`.
- Tempos are stored under `theory.tempo` by `ui/tempos.ts`. A drill (`DRILLS`) uses
  `useStoredTempo(id, fallback)`: the last tempo set, and the best (fastest tempo of a whole round;
  the scene's clock calls `step(i, steps)`). Every other scene with a tempo slider is in `PLAYERS`
  and uses `useLastTempo(id, fallback)`, which keeps only the last tempo the learner set; the solo
  backings keep one tempo per backing (`solo-<backing>`), and a shared take's tempo is not saved.
  A new scene with a tempo adds its id. localStorage is reached only through `platform/storage.ts`.
- A link's `?lang=` (the practice app's "Why?" links carry its page language) opens Theory in that
  language for the visit: `linkLang()` reads it, it is not saved unless the learner picks a
  language, and `App` takes it off the address.
- `ui/TrainerLink.tsx` opens the practice app on a key and progression (`ui/trainerLink.ts` writes its
  share link by hand; the share format is not in `shared/`). It renders nothing when the practice app lacks the
  scale or a chord. The lesson's language goes in `&lang=`, never in the share payload: the practice
  app opens in it, over the language it was last used in. A link may also set the box(es), given
  in our numbering (box 1 from the minor root on string 6, even in a major key) and turned into the
  practice app's (by the degree a box starts on), and swing (on for a shuffle backing). Of two
  boxes, the practice app keeps only the first when it draws them apart: it puts every box at its
  lowest frets, so the pair that straddles the nut (box 3 → 4 in A minor) is not side by side there. `VampLink` is for a scene with no
  progression of its own: the key's i and iv (m7) or I and IV, two bars each. Links today: the
  Pentatonic Map (boxes, keys, root), Pentatonic across the neck (boxes, joins, sequences, major),
  Blues (the 12-bar, swing on), Keys and progressions, and Soloing.
  A lesson's optional `practice` (key, chords or the vamp, boxes, swing) is the same link at its end.
- A solo take (K7.6) is saved and shared by `ui/savedTake.ts`: the last take under `theory.take`, written
  when a recording pass ends (and emptied by Clear), and a link `/theory/solo?take=<encodeTake()>#record`.
  Opening a link never saves over your own take, and `?take=` is dropped from the address once read. `decodeTake()` rejects any code that is not a
  take of a known backing, key, tempo and box. A page opened with a `#step` scrolls to it.
- Each library card with a quiz shows its status from the same progress (`lessonStatus()`): not
  started (no answer), in progress, done (at least `DONE_AFTER` = 10 recent answers, 80% right).
- Session progress lives in `theory.sessions` (`ui/sessionProgress.ts`): `{ v: 1, ticks: { [slug]: number[] } }`,
  the indexes of the "I can do this" boxes ticked. A session is **done** when every box of its `canDo` is ticked (`isDone()`);
  done is derived and never stored. Each session card on the path page shows done status once completed, and the main button directs to `nextSession()`.
  Per-session strum speed lives in `theory.strumSpeed` (`ui/sessions/strumSpeed.ts`).

## Lessons

- **Adding a lesson:** create `lessons/<slug>/` (steps with concept IDs, `copy.en.ts`,
  `copy.vi.ts`, pure `scenes.ts` + test), add it to `LESSONS` in `lessons/index.ts` (the list is
  now `LibraryPage`), and add a case to `ui/lessons/LessonScene.tsx`. Shared tests then check:
  unique slug, concept IDs exist in `docs/theory-knowledge`, same keys/lengths/placeholders in vi
  and en, no empty strings.
- **Adding a session:** create `sessions/<slug>/` (parts with blocks, `copy.en.ts`, `copy.vi.ts`,
  test), add it to `SESSIONS` in `sessions/index.ts`, and list it in `public/sitemap.xml`.
- Time is drawn on `ui/BeatGrid.tsx` (one bar as cells; a note is a block as long as it lasts,
  a rest an empty outline, count words underneath).
- Scenes draw on `ui/Fretboard.tsx` (dots you click to hear, optional box frame, `onDot` to react
  to a click, `faint` dots for places to click that are not notes of the picture) and `ui/Tab.tsx` (six-line tab whose numbers play). Positions come from `scenes.ts`,
  never from the component. `Tab` scrolls itself to keep the playing column in view; a note's
  `text` replaces its fret number for technique marks (`7b9`, `h7`, `/7~`). With `counts` it shows
  the count word each column starts on, and `barLines` draws bar lines.
- Melodic ideas come from `motif()` / `landOn()` in `core/music/licks.ts` (indexes into a
  pitch-ordered list of scale notes), never typed in.
- A barre is drawn with `ui/BarreBar.tsx`. Shared controls live in `ui/controls.tsx` (`ChipGroup`, `OnOff`, `Tempo`, `KeyFinder`); a chord
  form is drawn with `ui/BarGrid.tsx` (re-exports `@shared/ui/BarGrid`, which Practice uses too). Key lists for a finder come from `byHomeFret()`.
- Notes on the neck come from `core/fretboard`: `NeckNote` (position, midi, spelled name, degree,
  tonic), `neckNote()`, `scaleNeck(tonic, scale, maxFret)`, `samePos()`, and `upAndDown()` for a run
  up and back. A lesson that needs more (blues: `isBlue`) extends `NeckNote`; it does not redefine it.
  A numbered box or position outline is `ui/PositionFrame.tsx`.
- `ui/keys.ts` holds the small helpers every scene uses (`posKey`, `signed`, `degreeText`); do not
  redefine them in a scene file.
- Lessons are listed in curriculum order in `LESSONS`; the library page numbers them from it, and
  each lesson ends with links to the lessons before and after it (`lessonNeighbours()`; the last one
  links back to `/theory/library`).

- Each lesson lists the concept IDs it teaches (`K3.4`…); the page shows them by name from
  `lessons/concepts.ts` (en + vi), and a test fails when a knowledge-base ID has no name. If
  teaching differs from the knowledge base, update the knowledge base in the same PR.
- Every lesson ships **vi and en together**; a test checks both have the same steps and keys.
  Use the shared glossary, [`glossary.md`](glossary.md): Vietnamese copy prefers the English term (root, box, bend…) unless the Vietnamese word is already plain, and degrees are written 1 ♭3 3 5 ♭7 (never R). `lessons/glossary.test.ts` fails on a word it lists to avoid.
- Write copy in our own words. No quotes, exercises, diagrams or transcriptions from the book;
  exercises are generated.
- Each step: one animated picture, one sentence of takeaway, one thing to try. List what is
  deliberately left out ("not yet").

## Sessions

The 32 guided sessions at `/theory/s/<slug>` are listed in order at `/theory`. Play songs by ear
starts with rhythm, keys and chords. Lead guitar builds from pentatonic box 1 to recording a solo
over chord changes. Learners can open any session and use the 13 topic lessons at `/theory/library`.
See [`theory-sessions.md`](theory-sessions.md) for the data model, blocks and contributor guidance.
Blocks are drawn by `ui/sessions/SessionBlock.tsx`. Ear and
challenge drills are pure TypeScript (`sessions/drills/`), and their sound is pure data
(`sessions/sound.ts`) played through the Web Audio player by `ui/sessions/playSound.ts`. Chord
shapes for sessions come from `sessions/voicing.ts` (open shape for beginner chords, lowest barre
otherwise). Sessions that strum declare `settings: ['strumSpeed']` to show the sticky settings bar
(`ui/sessions/SessionSettings.tsx`). Sessions with `earLevel` link to `/ear-training?level=n&lang=…`
after the challenge part. A session with `practice` links to Practice when completed. For example,
`new-song` opens G major over I–V–vi–IV, and `your-first-solo` opens the full A blues in box 1
with swing. After all 32 sessions are complete, the path page and completion panel offer Practice
and Theory Review.

## Legato practice

`/theory/legato` holds legato exercises outside the 32 sessions, laid out like the arpeggios
(how it works, fretboard map, rhythm pattern and tab, apply on backing). The data is in
`theory/src/legato/` (core and i18n only, like `arpeggios/`):

- A `LegatoExercise` has keys, three `LegatoLevel`s (subdivision 2, 3 or 4, a start `bpm` and a
  `goalBpm`; each level changes the split of the beat, how often the pick sounds, the range or
  where the groups fall, not only the tempo) and `phrase({ tonic, level, direction, seed })`,
  which returns the timed line (`LegatoNote`s), its loop length in whole bars, the frames and the
  notes drawn on the neck. `newLick` lists the levels that offer "New lick": their phrase
  depends on the seed (seeded RNG, seed 0 is the line the copy describes), and the test runs
  several seeds there. A phrase written to land on one chord of the backing names the bar it
  starts on (`startBar`) and its `chords`; it then plays once a pass from that bar, and the test
  checks that a target on a bar line is a tone of that bar's chord.
- Lines are built from the core, never typed: notes from `neckNote()` and the positions,
  techniques from `techniques()` (same string: hammer-on going up, pull-off going down; a new
  string picked or hammered from nowhere), fingers from `handFingers()` or `fingerMap()`
  (`core/fretboard/legatoLine.ts`, `threeNps.ts`). `legatoFaults()` states the rules every line
  keeps; `legato.test.ts` runs it over every exercise, level and direction in a sharp and a flat key,
  and checks every key stays within 22 frets.
- Sound: `legatoPlan()` (`shared/core/audio/legatoPlan.ts`, also behind the blues `lickPlan()`)
  turns a line into one pluck per pick with a glide for every legato note; a hammer-on from nowhere
  is a new, softer pluck. A line of several notes uses the player's `'legato'` tone (rings longer);
  the plain pluck and the mix levels are unchanged.
- Each exercise × level keeps its tempo under `theory.tempo` as `legato:<slug>:<level>` (last and
  best, `useStoredTempo`); Speed up adds 4 BPM after every whole round up to the goal, and the index
  shows the highest level reached (`Level 3 · 104/132 BPM`).
- A session lists its exercises in `legato` (like `appendix` for arpeggios): a card at the end of
  its Play part, never part of `isDone()`. The test checks both directions of the link.

## Commands

Same as the rest of the repo: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`
(CI order). `npx vitest run theory` runs only Theory tests.
