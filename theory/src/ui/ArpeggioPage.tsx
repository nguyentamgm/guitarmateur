import { useMemo, useState } from 'react';
import {
  arpeggioNeighbours,
  type Arpeggio,
  type ArpeggioFeel,
  type ArpeggioPattern,
} from '../arpeggios';
import {
  arpeggioOrder,
  matchesStart,
  upAndDown,
  voiceLeadRuns,
  type ArpeggioDirection,
  type ArpeggioNote,
  type ArpeggioStart,
} from '../core/fretboard';
import { chordNotes, chordSymbol, format, type DegreeLabel } from '../core/music';
import { beatSeconds, cellSeconds, swingDelay, swingLength } from '../core/rhythm';
import { fill } from '../i18n';
import { findSession } from '../sessions';
import { useTheory } from './context';
import { Button, ChipGroup, Tempo } from './controls';
import { Fretboard, type DotTone, type FretDot } from './Fretboard';
import { useNeckGeometry } from './geometry';
import { degreeText, posKey } from './keys';
import { Link } from './Link';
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

function buildTabRun(
  pattern: ArpeggioPattern,
  direction: ArpeggioDirection,
  start: ArpeggioStart,
): { readonly notes: ArpeggioNote[]; readonly barLines: number[] } {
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
    const notes: ArpeggioNote[] = [];
    const barLines: number[] = [];
    pattern.bars.forEach((bar, i) => {
      if (i > 0) barLines.push(notes.length);
      notes.push(...(runs?.[i] ?? orderBar(bar.notes, direction, start, anchorStart)));
    });
    return { notes, barLines };
  }
  return { notes: arpeggioOrder(pattern.notes, direction, start, { anchorStart }), barLines: [] };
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

  const clock = useClock(ordered.length, stepSec, (i, delay) => {
    const barStart = barStarts.reduce((best, s) => (s <= i ? s : best), 0);
    const offset = i - barStart;
    if (offset % subdivision === 0) {
      player.click((offset / subdivision) % beatsPerBar === 0, delay);
    }
    const at = swing ? delay + swingDelay(offset, swing, bpm) : delay;
    const len = swing ? swingLength(offset, swing) * beatSeconds(bpm) * 0.9 : stepSec * 0.9;
    player.pluck(ordered[i]!.midi, at, len);
  });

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
    const guideFromKeys = new Set(guidePairs?.map((p) => posKey(p.from)));
    const guideToKeys = new Set(guidePairs?.map((p) => posKey(p.to)));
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
    for (const n of pattern.notes) {
      const key = posKey(n);
      const isStart = hasStartPicker && start !== '1' && matchesStart(n.degree, start);
      const isFrom = key === fromKey || guideFromKeys.has(key);
      const isTo = key === toKey || guideToKeys.has(key);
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
        label: labels === 'degrees' ? degreeText(n.degree) : n.name,
        tone: isStart || isTo ? 'target' : degreeTone(n.degree),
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
    voiceLeadBridge,
    guidePairs,
    hasGuidePairs,
  ]);

  const active = clock.current === null ? [] : [posKey(ordered[clock.current]!)];
  const columns = ordered.map((n): TabNote[] => [
    { key: posKey(n), string: n.string, fret: n.fret, midi: n.midi },
  ]);
  const spelled = chordNotes(pattern.chord).map(format).join(' · ');
  const suggestedSessions = arpeggio.sessions
    .map((slug) => findSession(slug))
    .filter((s): s is NonNullable<typeof s> => s !== undefined);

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
      </section>

      {/* Part 1: How it works */}
      <section id="how-it-works" className="step">
        <div className="step-head prose">
          <h2>{ui.arpeggios.howItWorksTitle}</h2>
        </div>
        <div className="text prose">
          {copy.howItWorks.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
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
            {neckFrom === 0 &&
              pattern.muted?.map((s) => (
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
            <Button onClick={clock.toggle}>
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
