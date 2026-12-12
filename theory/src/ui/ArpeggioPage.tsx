import { useMemo, useRef, useState } from 'react';
import {
  arpeggioNeighbours,
  buildTabRun,
  type Arpeggio,
  type ArpeggioFeel,
} from '../arpeggios';
import {
  matchesStart,
  type ArpeggioDirection,
  type ArpeggioNote,
  type ArpeggioStart,
} from '../core/fretboard';
import { CHORDS, chordNotes, chordSymbol, format, type DegreeLabel } from '../core/music';
import { beatSeconds, cellSeconds, swingDelay, swingLength } from '../core/rhythm';
import { fill } from '../i18n';
import { findConceptEntry } from '../lessons';
import { findSession } from '../sessions';
import { useTheory } from './context';
import { Button, ChipGroup, Tempo } from './controls';
import { Fretboard, type DotTone, type FretDot } from './Fretboard';
import { useNeckGeometry } from './geometry';
import { degreeText, posKey } from './keys';
import { Link } from './Link';
import { PositionFrame } from './PositionFrame';
import { hrefFor } from './router';
import { BackingTrack } from './sessions/BackingTrack';
import { Tab, type TabNote } from './Tab';
import { useClock } from './useClock';

function degreeTone(degree: DegreeLabel): DotTone {
  if (degree === '1' || degree === '8') return 'home';
  if (degree === '3' || degree === 'b3') return 'plain';
  if (degree === '5' || degree === 'b5' || degree === '#5') return 'soft';
  if (degree === '7' || degree === 'b7' || degree === 'bb7') return 'homeMajor';
  return 'blue';
}

export function ArpeggioPage({
  arpeggio,
  fromSession,
}: {
  arpeggio: Arpeggio;
  fromSession?: string;
}) {
  const { ui, lang, player } = useTheory();
  const copy = arpeggio.copy[lang];
  const { prev, next } = arpeggioNeighbours(arpeggio.slug);
  const backSession = fromSession ? findSession(fromSession) : undefined;

  const [variantIdx, setVariantIdx] = useState(0);
  const pattern = arpeggio.patterns[variantIdx] ?? arpeggio.patterns[0]!;
  const [labels, setLabels] = useState<'degrees' | 'notes'>('degrees');
  const [direction, setDirection] = useState<ArpeggioDirection>(
    () => pattern.directions[0] ?? 'up',
  );
  const [start, setStart] = useState<ArpeggioStart>(() => pattern.starts?.[0] ?? '1');
  const [feel, setFeel] = useState<ArpeggioFeel>(() => pattern.feels?.[0] ?? 'straight');
  const [bpm, setBpm] = useState(() => pattern.bpm);

  const hasStartPicker = (pattern.starts?.length ?? 0) > 1;
  const { notes: ordered, barLines } = useMemo(
    () => buildTabRun(pattern, direction, start),
    [pattern, direction, start],
  );
  const guidePairs = pattern.guidePairs;
  const hasGuidePairs = (guidePairs?.length ?? 0) > 0;
  const voiceLeadBridge = useMemo(() => {
    if (!pattern.voiceLeading || hasGuidePairs || barLines.length === 0) return null;
    const idx = barLines[0]!;
    const from = ordered[idx - 1];
    const to = ordered[idx];
    return from && to ? { from, to } : null;
  }, [pattern.voiceLeading, hasGuidePairs, barLines, ordered]);

  const subdivision = pattern.subdivision ?? 2;
  const beatsPerBar = pattern.beatsPerBar ?? 4;
  const stepSec = cellSeconds(bpm, subdivision);
  const hasFeelPicker = (pattern.feels?.length ?? 0) > 1;
  const swing = subdivision === 2 && feel === 'shuffle' ? 1 : 0;

  const barStarts = useMemo(() => [0, ...barLines], [barLines]);

  // A Shuffle phrase without bar lines and an odd number of eighths ends halfway through a beat.
  // Counting the steps handed to the clock since Start (not the step in the phrase) carries the
  // beat, the click and the long–short pairs on across each loop seam instead of restarting them.
  const runsOn = swing === 1 && barLines.length === 0 && ordered.length % subdivision !== 0;
  const scheduled = useRef(0);

  const clock = useClock(ordered.length, stepSec, (i, delay) => {
    const step = scheduled.current++;
    const barStart = barStarts.reduce((best, s) => (s <= i ? s : best), 0);
    const offset = runsOn ? step : i - barStart;
    if (offset % subdivision === 0) {
      player.click((offset / subdivision) % beatsPerBar === 0, delay);
    }
    const at = swing ? delay + swingDelay(offset, swing, bpm) : delay;
    const len = swing ? swingLength(offset, swing) * beatSeconds(bpm) * 0.9 : stepSec * 0.9;
    player.pluck(ordered[i]!.midi, at, len);
  });

  const hasMultiChordBars = useMemo(
    () =>
      Boolean(
        pattern.bars &&
          pattern.bars.length > 1 &&
          !hasGuidePairs &&
          !pattern.voiceLeading &&
          pattern.bars.some((b) => chordSymbol(b.chord) !== chordSymbol(pattern.chord)),
      ),
    [pattern.bars, pattern.chord, pattern.voiceLeading, hasGuidePairs],
  );
  const currentStep = clock.current;
  const activeBar = useMemo(() => {
    if (!hasMultiChordBars || currentStep === null || !pattern.bars) return undefined;
    if (pattern.bars.length !== barStarts.length) return undefined;
    const barIdx = barStarts.reduce((best, s, idx) => (s <= currentStep ? idx : best), 0);
    return pattern.bars[barIdx];
  }, [hasMultiChordBars, currentStep, pattern.bars, barStarts]);
  // Every Start is a fresh pass: the seam count begins again on the first step.
  const toggleClock = () => {
    if (!clock.playing) scheduled.current = 0;
    clock.toggle();
  };

  const selectVariant = (idx: number) => {
    clock.stop();
    const target = arpeggio.patterns[idx]!;
    setVariantIdx(idx);
    setBpm(target.bpm);
    if (!target.directions.includes(direction)) setDirection(target.directions[0] ?? 'up');
    const nextStarts = target.starts ?? ['1'];
    if (!nextStarts.includes(start)) setStart(nextStarts[0] ?? '1');
    const nextFeels = target.feels ?? ['straight'];
    if (!nextFeels.includes(feel)) setFeel(nextFeels[0] ?? 'straight');
  };

  const changeDirection = (d: ArpeggioDirection) => {
    clock.stop();
    setDirection(d);
  };

  const changeStart = (s: ArpeggioStart) => {
    clock.stop();
    setStart(s);
  };

  const changeFeel = (f: ArpeggioFeel) => {
    clock.stop();
    setFeel(f);
  };

  const neckFrom = pattern.minFret > 1 ? Math.max(0, pattern.minFret - 1) : 0;
  const neckFrets = Math.max(neckFrom + 4, pattern.maxFret + 1);
  const geometry = useNeckGeometry(neckFrets, { from: neckFrom });

  const dots = useMemo(() => {
    const byKey = new Map<string, FretDot>();
    const fromKey = voiceLeadBridge ? posKey(voiceLeadBridge.from) : null;
    const toKey = voiceLeadBridge ? posKey(voiceLeadBridge.to) : null;
    // A guide-tone note is labelled with its role in the change it marks (F is ♭7 of G7 there,
    // not ♭3 of the Dm7 that also holds it), so its degree agrees with its ♭7 / 3 mark.
    const guideFrom = new Map<string, ArpeggioNote>(
      guidePairs?.map((p) => [posKey(p.from), p.from] as const),
    );
    const guideTo = new Map<string, ArpeggioNote>(
      guidePairs?.map((p) => [posKey(p.to), p.to] as const),
    );
    for (const n of pattern.scaleContext ?? []) {
      const key = posKey(n);
      byKey.set(key, {
        key,
        string: n.string,
        fret: n.fret,
        midi: n.midi,
        label: labels === 'degrees' ? degreeText(n.degree) : n.name,
        tone: 'plain',
        dim: true,
      });
    }
    // The note the run actually opens on is a start note even when its guide role names another
    // degree (Start on 3rd can open on F, Dm7's ♭3, which is marked ♭7 for G7 → Cmaj7).
    const firstKey = hasGuidePairs && ordered[0] ? posKey(ordered[0]) : null;
    const activeBarByKey = activeBar
      ? new Map(activeBar.notes.map((n) => [posKey(n), n] as const))
      : null;
    for (const n of pattern.notes) {
      const key = posKey(n);
      const barNote = activeBarByKey?.get(key);
      const inActiveBar = activeBarByKey === null || barNote !== undefined;
      const shown = guideFrom.get(key) ?? guideTo.get(key) ?? barNote ?? n;
      const degree = shown.degree;
      const isStart =
        hasStartPicker && start !== '1' && (matchesStart(degree, start) || key === firstKey);
      const isFrom = key === fromKey || guideFrom.has(key);
      const isTo = key === toKey || guideTo.has(key);
      const mark = hasGuidePairs
        ? isFrom && isTo
          ? '♭7→3'
          : isFrom
            ? '♭7'
            : isTo
              ? '3'
              : undefined
        : isFrom && isTo
          ? '1→2'
          : isFrom
            ? '1'
            : isTo
              ? '2'
              : undefined;
      byKey.set(key, {
        key,
        string: n.string,
        fret: n.fret,
        midi: n.midi,
        label: labels === 'degrees' ? degreeText(degree) : shown.name,
        tone: isStart || isTo ? 'target' : degreeTone(degree),
        dim: !inActiveBar || undefined,
        halo: isFrom || isTo || undefined,
        mark,
      });
    }
    return [...byKey.values()];
  }, [
    pattern.notes,
    pattern.scaleContext,
    labels,
    hasStartPicker,
    start,
    ordered,
    voiceLeadBridge,
    guidePairs,
    hasGuidePairs,
    activeBar,
  ]);

  const currentNote = clock.current === null ? undefined : ordered[clock.current];
  const active = currentNote ? [posKey(currentNote)] : [];
  const columns = ordered.map((n): TabNote[] => [
    { key: posKey(n), string: n.string, fret: n.fret, midi: n.midi },
  ]);
  const baseFormula = CHORDS[pattern.chord.id].formula;
  const baseNotes = chordNotes(pattern.chord);
  const spelled = pattern.formula
    .map((d) => {
      const idx = baseFormula.indexOf(d);
      return idx >= 0 && baseNotes[idx] ? format(baseNotes[idx]!) : degreeText(d);
    })
    .join(' · ');
  const suggestedSessions = arpeggio.sessions
    .map((slug) => findSession(slug))
    .filter((s): s is NonNullable<typeof s> => s !== undefined);
  const conceptEntries = (arpeggio.concepts ?? [])
    .map((id) => findConceptEntry(id))
    .filter((e): e is NonNullable<typeof e> => e !== undefined);

  return (
    <main className="wrap">
      <section className="hero">
        <div className="controls">
          <Link href={hrefFor({ page: 'arpeggios' })} className="back">
            {ui.arpeggios.backToIndex}
          </Link>
          {backSession && (
            <Link href={hrefFor({ page: 'session', slug: backSession.slug })} className="back">
              {fill(ui.arpeggios.backToSession, { title: backSession.copy[lang].title })}
            </Link>
          )}
        </div>
        <span className="eyebrow">{ui.arpeggios.groups[arpeggio.group].title}</span>
        <h1>{copy.title}</h1>
        <p className="lead">{copy.summary}</p>
        {suggestedSessions.length > 0 && (
          <p className="prose muted">
            {ui.arpeggios.suggestedIn}
            {': '}
            {suggestedSessions.map((s, i) => (
              <span key={s.slug}>
                {i > 0 && ' · '}
                <Link href={hrefFor({ page: 'session', slug: s.slug })}>
                  {s.copy[lang].title}
                </Link>
              </span>
            ))}
          </p>
        )}
        {conceptEntries.length > 0 && (
          <p className="prose muted">
            {ui.session.conceptsLabel}
            {': '}
            {conceptEntries.map((entry, i) => (
              <span key={entry.id}>
                {i > 0 && ' · '}
                <Link href={`${hrefFor({ page: 'concepts' })}#${entry.id}`}>
                  {entry.copy[lang].name}
                </Link>
              </span>
            ))}
          </p>
        )}
      </section>

      {/* Part 1: How it works */}
      <section id="how-it-works" className="step">
        <div className="step-head prose">
          <h2>{ui.arpeggios.howItWorksTitle}</h2>
        </div>
        <div className="text prose">
          {copy.howItWorks.map((block, i) =>
            typeof block === 'string' ? (
              <p key={i}>{block}</p>
            ) : (
              <ul key={i}>
                {block.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            ),
          )}
        </div>
        <div className="formula">
          <span>{chordSymbol(pattern.chord)}</span>
          {pattern.formula.map((d) => (
            <span key={d} className={d === '1' ? 'h' : undefined}>
              {degreeText(d)}
            </span>
          ))}
          <span className="muted">{spelled}</span>
        </div>
      </section>

      {/* Part 2: Fretboard map */}
      <section id="fretboard" className="step">
        <div className="step-head prose">
          <h2>{ui.arpeggios.fretboardTitle}</h2>
        </div>
        <div className="board">
          <div className="controls">
            {arpeggio.patterns.length > 1 && (
              <ChipGroup<number>
                label={ui.arpeggios.variant}
                items={arpeggio.patterns.map((p, i) => ({
                  value: i,
                  text: copy.variants?.[p.id] ?? chordSymbol(p.chord),
                }))}
                value={variantIdx}
                onChange={selectVariant}
              />
            )}
            <ChipGroup<'degrees' | 'notes'>
              label={ui.arpeggios.labels}
              items={[
                { value: 'degrees', text: ui.arpeggios.degrees },
                { value: 'notes', text: ui.arpeggios.notes },
              ]}
              value={labels}
              onChange={setLabels}
            />
          </div>
          <div className="legend">
            <span>
              <i className="swatch home" />
              {ui.arpeggios.legendRoot}
            </span>
            <span>
              <i className="swatch plain" />
              {ui.arpeggios.legendThird}
            </span>
            <span>
              <i className="swatch soft" />
              {ui.arpeggios.legendFifth}
            </span>
            {pattern.formula.some((d) => d === '7' || d === 'b7' || d === 'bb7') && (
              <span>
                <i className="swatch homeMajor" />
                {ui.arpeggios.legendSeventh}
              </span>
            )}
            {hasStartPicker && start !== '1' && (
              <span>
                <i className="swatch homeMajor" />
                {ui.arpeggios.legendStart}
              </span>
            )}
            {hasGuidePairs && (
              <>
                <span>
                  <i className="swatch halo" />
                  {ui.arpeggios.legendGuideFrom}
                </span>
                <span>
                  <i className="swatch homeMajor" />
                  {ui.arpeggios.legendGuideTo}
                </span>
              </>
            )}
            {voiceLeadBridge && (
              <>
                <span>
                  <i className="swatch halo" />
                  {ui.arpeggios.legendBar1End}
                </span>
                <span>
                  <i className="swatch homeMajor" />
                  {ui.arpeggios.legendBar2Start}
                </span>
              </>
            )}
            {(pattern.scaleContext?.length ?? 0) > 0 && (
              <span>
                <i className="swatch plain dim" />
                {ui.arpeggios.legendScale}
              </span>
            )}
          </div>
          <Fretboard
            geometry={geometry}
            dots={dots}
            box={pattern.box}
            active={active}
            label={fill(ui.arpeggios.fretboardLabel, { title: copy.title })}
          >
            {pattern.frames?.map((f) => (
              <PositionFrame
                key={f.index}
                g={geometry}
                span={f}
                on={
                  currentNote !== undefined &&
                  currentNote.fret >= f.minFret &&
                  currentNote.fret <= f.maxFret
                }
              />
            ))}
            {guidePairs?.map(
              (pair) =>
                posKey(pair.from) !== posKey(pair.to) && (
                  <line
                    key={`${posKey(pair.from)}-${posKey(pair.to)}`}
                    className="guideline"
                    x1={geometry.x(pair.from.fret)}
                    y1={geometry.y(pair.from.string)}
                    x2={geometry.x(pair.to.fret)}
                    y2={geometry.y(pair.to.string)}
                  />
                ),
            )}
            {voiceLeadBridge && posKey(voiceLeadBridge.from) !== posKey(voiceLeadBridge.to) && (
              <line
                className="guideline"
                x1={geometry.x(voiceLeadBridge.from.fret)}
                y1={geometry.y(voiceLeadBridge.from.string)}
                x2={geometry.x(voiceLeadBridge.to.fret)}
                y2={geometry.y(voiceLeadBridge.to.string)}
              />
            )}
            {pattern.muted?.map((s) => (
              <text key={s} className="mutex" x={geometry.x(0)} y={geometry.y(s)}>
                {ui.session.mutedMark}
              </text>
            ))}
          </Fretboard>
          <p className="caption" aria-live="polite">
            {copy.fretboardNote}
          </p>
        </div>
      </section>

      {/* Part 3: Rhythm pattern (Tab + Tempo + Direction + Start note) */}
      <section id="pattern" className="step">
        <div className="step-head prose">
          <h2>{ui.arpeggios.patternTitle}</h2>
        </div>
        <div className="board">
          <div className="controls">
            <Button onClick={toggleClock}>
              {clock.playing ? ui.session.stop : ui.session.start}
            </Button>
            <Tempo
              label={ui.arpeggios.tempo}
              text={fill(ui.arpeggios.bpm, { bpm })}
              bpm={bpm}
              onChange={setBpm}
            />
            <ChipGroup<ArpeggioDirection>
              label={ui.arpeggios.direction}
              items={pattern.directions.map((d) => ({
                value: d,
                text: pattern.voiceLeading
                  ? ui.arpeggios.voiceLeadDirections[d]
                  : ui.arpeggios.directions[d],
              }))}
              value={direction}
              onChange={changeDirection}
            />
            {hasStartPicker && pattern.starts && (
              <ChipGroup<ArpeggioStart>
                label={ui.arpeggios.startNote}
                items={pattern.starts.map((s) => ({
                  value: s,
                  text: ui.arpeggios.starts[s],
                }))}
                value={start}
                onChange={changeStart}
              />
            )}
            {hasFeelPicker && pattern.feels && (
              <ChipGroup<ArpeggioFeel>
                label={ui.arpeggios.feel}
                items={pattern.feels.map((f) => ({
                  value: f,
                  text: ui.arpeggios.feels[f],
                }))}
                value={feel}
                onChange={changeFeel}
              />
            )}
          </div>
          <Tab
            columns={columns}
            label={fill(ui.arpeggios.tabLabel, { title: copy.title })}
            active={active}
            column={clock.current}
            barLines={barLines}
          />
          <p className="caption" aria-live="polite">
            {copy.patternNote}
          </p>
        </div>
      </section>

      {/* Part 4: Apply on backing */}
      <section id="backing" className="step">
        <div className="step-head prose">
          <h2>{ui.arpeggios.backingTitle}</h2>
        </div>
        <p className="prose">{copy.backingNote}</p>
        <BackingTrack
          block={{ kind: 'backingTrack', key: 'backing', ...arpeggio.backing }}
          label={fill(ui.arpeggios.backingLabel, { title: copy.title })}
        />
      </section>

      <nav className="lesson-nav" aria-label={ui.lessonNavLabel}>
        <div className="lesson-nav-links">
          {prev && (
            <Link
              href={hrefFor({ page: 'arpeggio', slug: prev.slug })}
              className="lesson-nav-card prev"
            >
              <span className="eyebrow">{ui.arpeggios.prevArpeggio}</span>
              <span className="lesson-title">{prev.copy[lang].title}</span>
            </Link>
          )}
          {next && (
            <Link
              href={hrefFor({ page: 'arpeggio', slug: next.slug })}
              className="lesson-nav-card next"
            >
              <span className="eyebrow">{ui.arpeggios.nextArpeggio}</span>
              <span className="lesson-title">{next.copy[lang].title}</span>
            </Link>
          )}
        </div>
      </nav>
      <footer className="foot">{ui.lessonFooter}</footer>
    </main>
  );
}
