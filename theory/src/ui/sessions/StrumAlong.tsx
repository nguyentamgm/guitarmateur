import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { beatSeconds } from '../../core/rhythm';
import { fill } from '../../i18n';
import { chordIn } from '../../sessions/chordSpec';
import { defaultPattern, strumSteps } from '../../sessions/strum';
import type { Block } from '../../sessions/types';
import { chordShape, shapeMidis } from '../../sessions/voicing';
import { BarGrid } from '../BarGrid';
import { useTheory } from '../context';
import { Button, ChipGroup, Tempo } from '../controls';
import { useClock } from '../useClock';
import { playStrumStep } from './playStrumStep';
import { useSessionStrumSpeed } from './sessionSettingsContext';
import { STRUM_SPREADS } from './strumSpeed';

export type StrumAlongBlock = Extract<Block, { kind: 'strumAlong' }>;

export function StrumAlong({ block }: { block: StrumAlongBlock }) {
  const { player, ui } = useTheory();
  const speed = useSessionStrumSpeed();
  const spread = STRUM_SPREADS[speed];
  const [tonic, setTonic] = useState(block.in.tonic);
  const [bpm, setBpm] = useState(block.bpm);
  const [countInDone, setCountInDone] = useState(false);

  const audioCountInLeftRef = useRef(0);

  useEffect(() => {
    setTonic(block.in.tonic);
  }, [block.in.tonic]);

  useEffect(() => {
    setBpm(block.bpm);
  }, [block.bpm]);

  const beatsPerBar = block.beatsPerBar ?? 4;
  const barSteps = beatsPerBar * 2;
  const pattern = block.pattern ?? defaultPattern(beatsPerBar);

  const steps = useMemo(
    () => strumSteps(block.bars.length, beatsPerBar, pattern),
    [block.bars.length, beatsPerBar, pattern],
  );

  const useCountIn = Boolean(block.countIn) && steps.length > barSteps;

  const barChords = useMemo(() => {
    const key = { tonic, mode: block.in.mode };
    return block.bars.map((spec) => {
      const specChord = chordIn(key, spec);
      const shape = chordShape(specChord.chord);
      const midis = shapeMidis(shape);
      return {
        roman: block.symbolsOnly ? '' : specChord.roman,
        symbol: block.numeralsOnly ? '' : specChord.symbol,
        midis,
      };
    });
  }, [block.bars, block.in.mode, block.numeralsOnly, block.symbolsOnly, tonic]);

  const onStep = useCallback(
    (i: number, delay: number) => {
      if (audioCountInLeftRef.current > 0) {
        const ci = barSteps - audioCountInLeftRef.current;
        audioCountInLeftRef.current -= 1;
        if (ci % 2 === 0) {
          player.click(ci === 0, delay);
        }
        return;
      }

      const stepIdx = useCountIn ? (i - barSteps + steps.length) % steps.length : i;
      const step = steps[stepIdx];
      if (!step) return;

      playStrumStep(player, step, barChords[step.bar]?.midis, delay, bpm, spread);
    },
    [barChords, barSteps, bpm, player, spread, steps, useCountIn],
  );

  const clock = useClock(steps.length, beatSeconds(bpm) / 2, onStep);
  const { current: clockStep, playing: clockPlaying } = clock;

  useEffect(() => {
    if (!clockPlaying) {
      audioCountInLeftRef.current = 0;
      setCountInDone(false);
    } else if (useCountIn && !countInDone && clockStep !== null && clockStep >= barSteps) {
      setCountInDone(true);
    }
  }, [barSteps, clockPlaying, clockStep, countInDone, useCountIn]);

  const togglePlayback = useCallback(() => {
    if (clock.playing) {
      audioCountInLeftRef.current = 0;
      setCountInDone(false);
      clock.stop();
      player.cancel();
      return;
    }
    audioCountInLeftRef.current = useCountIn ? barSteps : 0;
    setCountInDone(false);
    clock.toggle();
  }, [barSteps, clock, player, useCountIn]);

  const barCells = useMemo(
    () => barChords.map((c) => ({ degree: c.roman, symbol: c.symbol })),
    [barChords],
  );

  const isCountingIn =
    useCountIn && clock.playing && !countInDone && (clock.current === null || clock.current < barSteps);

  const displayStepIdx =
    !clock.playing || clock.current === null || isCountingIn
      ? null
      : useCountIn
        ? (clock.current - barSteps + steps.length) % steps.length
        : clock.current;

  const currentBar = displayStepIdx !== null ? (steps[displayStepIdx]?.bar ?? null) : null;
  const currentBeat = isCountingIn
    ? clock.current !== null
      ? Math.floor(clock.current / 2)
      : null
    : displayStepIdx !== null
      ? (steps[displayStepIdx]?.beat ?? null)
      : null;
  const currentEighth = displayStepIdx !== null ? displayStepIdx % barSteps : null;

  const label = useMemo(
    () => barChords.map((c) => c.roman || c.symbol).join('–'),
    [barChords],
  );

  const showPatternSlots = Boolean(block.pattern);

  return (
    <div className="board">
      {block.keys && (
        <div className="controls">
          <ChipGroup<string>
            label={ui.session.key}
            items={block.keys.map((k) => ({ value: k, text: k }))}
            value={tonic}
            onChange={setTonic}
          />
        </div>
      )}
      <div className="controls">
        <Button onClick={togglePlayback}>
          {clock.playing ? ui.session.stop : ui.session.play}
        </Button>
        <Tempo
          label={ui.session.tempo}
          text={fill(ui.session.bpm, { bpm })}
          bpm={bpm}
          onChange={setBpm}
        />
      </div>
      <BarGrid label={label} bars={barCells} current={currentBar} />
      {isCountingIn || !showPatternSlots ? (
        <div
          className="count-line"
          aria-hidden="true"
          style={{ display: 'flex', gap: '8px', alignItems: 'center', fontFamily: 'var(--f-mono)' }}
        >
          <span
            style={{
              fontSize: 'var(--t-label)',
              color: 'var(--muted)',
              textTransform: 'uppercase',
            }}
          >
            {isCountingIn ? ui.session.countIn : ui.session.countLabel}
          </span>
          {Array.from({ length: beatsPerBar }, (_, i) => (
            <span
              key={i}
              style={{
                padding: '2px 8px',
                borderRadius: '4px',
                fontWeight: currentBeat === i ? 700 : 400,
                background: currentBeat === i ? 'var(--accent)' : 'transparent',
                color: currentBeat === i ? 'var(--accent-ink)' : 'var(--muted)',
              }}
            >
              {i + 1}
            </span>
          ))}
        </div>
      ) : (
        <div className="strum-pattern-line" aria-hidden="true">
          <span className="strum-pattern-label">{ui.session.strum}</span>
          {Array.from({ length: barSteps }, (_, i) => {
            const ch = pattern[i]!;
            const isDown = i % 2 === 0;
            const isGhost = ch === '-';
            const active = currentEighth === i;
            const countText = isDown ? String(Math.floor(i / 2) + 1) : ui.session.andSyllable;
            return (
              <span
                key={i}
                className={
                  active
                    ? 'strum-slot is-active'
                    : isGhost
                      ? 'strum-slot is-ghost'
                      : 'strum-slot'
                }
              >
                <span className="strum-stroke">{isDown ? '↓' : '↑'}</span>
                <span className="strum-count">{countText}</span>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
