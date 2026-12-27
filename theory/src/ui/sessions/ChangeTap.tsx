import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { beatSeconds } from '../../core/rhythm';
import { fill } from '../../i18n';
import { changeBars, changePlan, judgeTaps, type TapScore } from '../../sessions/changes';
import { chordIn } from '../../sessions/chordSpec';
import { defaultPattern, strumSteps } from '../../sessions/strum';
import type { Block, ChangeTapCopy, ChordSpec } from '../../sessions/types';
import { chordShape, shapeMidis } from '../../sessions/voicing';
import { BarGrid, type BarMark } from '../BarGrid';
import { useTheory } from '../context';
import { Button, ChipGroup, Tempo } from '../controls';
import { useClock } from '../useClock';
import { playStrumStep } from './playStrumStep';
import { useSessionStrumSpeed } from './sessionSettingsContext';
import { STRUM_SPREADS } from './strumSpeed';

export type ChangeTapBlock = Extract<Block, { kind: 'changeTap' }>;

interface BarChordInfo {
  readonly roman: string;
  readonly symbol: string;
  readonly midis: readonly number[];
}

type RunMode = 'idle' | 'test' | 'replay';

/** One 4/4 bar of count-in in eighth-note steps before bar 1 of a test round. */
const COUNT_IN_STEPS = 8;

export function ChangeTap({ block, copy }: { block: ChangeTapBlock; copy: ChangeTapCopy }) {
  const { player, ui } = useTheory();
  const speed = useSessionStrumSpeed();
  const spread = STRUM_SPREADS[speed];

  const [tonic, setTonic] = useState(block.in.tonic);
  const [bpm, setBpm] = useState(block.bpm);
  const [plan, setPlan] = useState<readonly ChordSpec[] | null>(null);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState<TapScore | null>(null);
  const [mode, setMode] = useState<RunMode>('idle');
  const [tapped, setTapped] = useState(false);

  const modeRef = useRef<RunMode>('idle');
  const planRef = useRef<readonly ChordSpec[] | null>(null);
  const barChordsRef = useRef<readonly BarChordInfo[]>([]);
  const startRef = useRef<number | null>(null);
  const tapsRef = useRef<number[]>([]);
  const tapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tapBtnRef = useRef<HTMLButtonElement | null>(null);

  // 4 beats per bar, standard strumming pattern (D-D-D-D-)
  const steps = useMemo(() => strumSteps(block.bars, 4, defaultPattern(4)), [block.bars]);
  const totalSteps = mode === 'replay' ? steps.length : COUNT_IN_STEPS + steps.length;

  const onStep = useCallback(
    (i: number, delay: number) => {
      if (modeRef.current === 'test') {
        if (i < COUNT_IN_STEPS) {
          if (i % 2 === 0) {
            player.click(i === 0, delay);
          }
          return;
        }
        const stepIdx = i - COUNT_IN_STEPS;
        if (stepIdx === 0) {
          startRef.current = performance.now() + delay * 1000;
        }
        const step = steps[stepIdx];
        if (!step) return;
        const chord = barChordsRef.current[step.bar];
        playStrumStep(player, step, chord?.midis, delay, bpm, spread);
        return;
      }

      const step = steps[i];
      if (!step) return;
      const chord = barChordsRef.current[step.bar];
      playStrumStep(player, step, chord?.midis, delay, bpm, spread);
    },
    [bpm, player, spread, steps],
  );

  const onComplete = useCallback(() => {
    const completedMode = modeRef.current;
    modeRef.current = 'idle';
    setMode('idle');

    if (completedMode !== 'test') return;
    const currentPlan = planRef.current;
    if (!currentPlan) return;
    const changeIndices = changeBars(currentPlan);
    const changes = changeIndices.map((b) => b * 4);
    const resultScore = judgeTaps(changes, tapsRef.current);
    setScore(resultScore);
    setFinished(true);
  }, []);

  const clock = useClock(totalSteps, beatSeconds(bpm) / 2, onStep, false, onComplete);
  const stopClock = clock.stop;

  const clearTapPulse = useCallback(() => {
    if (tapTimerRef.current !== null) {
      clearTimeout(tapTimerRef.current);
      tapTimerRef.current = null;
    }
    setTapped(false);
  }, []);

  const stopRound = useCallback(() => {
    stopClock();
    player.cancel();
    clearTapPulse();
    modeRef.current = 'idle';
    setMode('idle');
    setPlan(null);
    setFinished(false);
    setScore(null);
    planRef.current = null;
    barChordsRef.current = [];
    startRef.current = null;
    tapsRef.current = [];
  }, [clearTapPulse, player, stopClock]);

  const stopReplay = useCallback(() => {
    stopClock();
    player.cancel();
    modeRef.current = 'idle';
    setMode('idle');
  }, [player, stopClock]);

  // If another clock on the page interrupts ours, keep mode in sync.
  useEffect(() => {
    if (!clock.playing && modeRef.current !== 'idle') {
      modeRef.current = 'idle';
      setMode('idle');
    }
  }, [clock.playing]);

  // Reset when block changes
  useEffect(() => {
    setTonic(block.in.tonic);
    setBpm(block.bpm);
    stopRound();
  }, [block.bpm, block.in.tonic, block.key, stopRound]);

  useEffect(() => () => clearTapPulse(), [clearTapPulse]);

  const changeKey = useCallback(
    (nextTonic: string) => {
      setTonic(nextTonic);
      stopRound();
    },
    [stopRound],
  );

  const changeBpm = useCallback(
    (nextBpm: number) => {
      setBpm(nextBpm);
      if (modeRef.current === 'test') {
        stopRound();
      }
    },
    [stopRound],
  );

  const startRound = useCallback(() => {
    const newPlan = changePlan(Math.random, block.pool, block.bars, block.holds);
    planRef.current = newPlan;
    setPlan(newPlan);

    const key = { tonic, mode: block.in.mode };
    const newBarChords: BarChordInfo[] = newPlan.map((spec) => {
      const specChord = chordIn(key, spec);
      const shape = chordShape(specChord.chord);
      const midis = shapeMidis(shape);
      return {
        roman: specChord.roman,
        symbol: specChord.symbol,
        midis,
      };
    });
    barChordsRef.current = newBarChords;
    tapsRef.current = [];
    startRef.current = null;
    clearTapPulse();
    setFinished(false);
    setScore(null);

    modeRef.current = 'test';
    setMode('test');
    clock.toggle();
  }, [block.bars, block.holds, block.in.mode, block.pool, clearTapPulse, clock, tonic]);

  const startReplay = useCallback(() => {
    if (!planRef.current || clock.playing) return;
    modeRef.current = 'replay';
    setMode('replay');
    clock.toggle();
  }, [clock]);

  const isTestPlaying = clock.playing && mode === 'test';
  const isCountingIn = isTestPlaying && (clock.current === null || clock.current < COUNT_IN_STEPS);
  const isReplaying = clock.playing && mode === 'replay';

  const onTap = useCallback(() => {
    if (modeRef.current !== 'test' || startRef.current === null) return;
    const elapsedSec = (performance.now() - startRef.current) / 1000;
    if (elapsedSec < -0.15) return;
    const beats = Math.max(0, elapsedSec / beatSeconds(bpm));
    tapsRef.current.push(beats);
    setTapped(true);
    if (tapTimerRef.current !== null) clearTimeout(tapTimerRef.current);
    tapTimerRef.current = setTimeout(() => {
      tapTimerRef.current = null;
      setTapped(false);
    }, 160);
  }, [bpm]);

  // Allow tapping with the Space bar during an active test round
  useEffect(() => {
    if (!isTestPlaying || isCountingIn) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat) return;
      const target = e.target;
      if (target instanceof HTMLElement && target.closest('input, select, textarea, a')) return;
      if (target instanceof HTMLButtonElement && target !== tapBtnRef.current) return;
      e.preventDefault();
      onTap();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCountingIn, isTestPlaying, onTap]);

  const activeStepIdx =
    !clock.playing || clock.current === null
      ? null
      : isReplaying
        ? clock.current
        : clock.current >= COUNT_IN_STEPS
          ? clock.current - COUNT_IN_STEPS
          : null;

  const currentBar = activeStepIdx !== null ? (steps[activeStepIdx]?.bar ?? null) : null;
  const currentBeat =
    isCountingIn && clock.current !== null
      ? Math.floor(clock.current / 2)
      : activeStepIdx !== null
        ? (steps[activeStepIdx]?.beat ?? null)
        : null;

  const barCells = useMemo(() => {
    if (!finished || !plan) {
      return Array.from({ length: block.bars }, () => ({ degree: '', symbol: '?' }));
    }
    return barChordsRef.current.map((c) => ({ degree: c.roman, symbol: c.symbol }));
  }, [block.bars, finished, plan]);

  const marks = useMemo(() => {
    if (!finished || !plan || !score) return undefined;
    const changeIndices = changeBars(plan);
    const extraCounts = new Map<number, number>();
    for (const rawBar of score.extraBars) {
      const clamped = Math.min(block.bars - 1, rawBar);
      extraCounts.set(clamped, (extraCounts.get(clamped) ?? 0) + 1);
    }

    const markMap = new Map<number, BarMark>();
    changeIndices.forEach((barIdx, i) => {
      const good = score.caught[i] ?? false;
      const extraHere = extraCounts.get(barIdx) ?? 0;
      if (good && extraHere > 0) {
        markMap.set(barIdx, {
          text: '✓+',
          good: false,
          description: ui.session.changeCaughtExtra,
        });
      } else {
        markMap.set(barIdx, {
          text: good ? '✓' : '✗',
          good,
          description: good ? ui.session.changeCaught : ui.session.changeMissed,
        });
      }
    });

    extraCounts.forEach((count, barIdx) => {
      if (!markMap.has(barIdx)) {
        markMap.set(barIdx, {
          text: count > 1 ? `+${count}` : '+',
          good: false,
          description: ui.session.changeExtra,
        });
      }
    });

    return Array.from({ length: block.bars }, (_, idx) => markMap.get(idx) ?? null);
  }, [
    block.bars,
    finished,
    plan,
    score,
    ui.session.changeCaught,
    ui.session.changeCaughtExtra,
    ui.session.changeExtra,
    ui.session.changeMissed,
  ]);

  const label = useMemo(() => {
    if (!finished || !plan) return `${block.bars} bars`;
    return barChordsRef.current.map((c) => c.roman).join('–');
  }, [block.bars, finished, plan]);

  return (
    <div className="board">
      {block.keys && (
        <div className="controls">
          <ChipGroup<string>
            label={ui.session.key}
            items={block.keys.map((k) => ({ value: k, text: k }))}
            value={tonic}
            onChange={changeKey}
          />
        </div>
      )}
      <div className="controls">
        {!clock.playing && !finished && (
          <Button onClick={startRound}>{ui.session.start}</Button>
        )}
        {isTestPlaying && (
          <>
            <button
              ref={tapBtnRef}
              type="button"
              className={tapped ? 'btn change-tap-btn is-tapped' : 'btn change-tap-btn'}
              disabled={isCountingIn}
              onClick={onTap}
            >
              {isCountingIn ? ui.session.countIn : copy.ask}
            </button>
            <Button onClick={stopRound} ghost>
              {ui.session.stop}
            </Button>
          </>
        )}
        {isReplaying && (
          <Button onClick={stopReplay} ghost>
            {ui.session.stop}
          </Button>
        )}
        {finished && score && !isReplaying && (
          <>
            <Button onClick={startReplay} ghost>
              {ui.session.playAgain}
            </Button>
            <Button onClick={startRound}>{ui.session.again}</Button>
          </>
        )}
        <Tempo
          label={ui.session.tempo}
          text={fill(ui.session.bpm, { bpm })}
          bpm={bpm}
          onChange={changeBpm}
        />
      </div>
      {clock.playing && (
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
          {[0, 1, 2, 3].map((i) => (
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
      )}
      {!finished && <p className="muted small">{ui.session.spaceHint}</p>}
      <BarGrid
        label={label}
        bars={barCells}
        current={isReplaying ? currentBar : null}
        marks={marks}
      />
      {finished && score && (
        <p className="caption good" aria-live="polite">
          {fill(copy.result, {
            caught: score.caught.filter(Boolean).length,
            total: score.caught.length,
            extra: score.extra,
          })}
        </p>
      )}
    </div>
  );
}
