import { useEffect, useRef, useState } from 'react';
import { fill } from '../../i18n';
import { soundSeconds } from '../../sessions/sound';
import type { Drill, DrillQuestion } from '../../sessions/drills';
import type { ListenCopy } from '../../sessions/types';
import { useTheory } from '../context';
import { Button, ChipGroup } from '../controls';
import { useReportPlaying } from '../playing';
import { playSound } from './playSound';
import { useSessionStrumSpeed } from './sessionSettingsContext';
import { STRUM_SPREADS } from './strumSpeed';

const ROUND = 8;
const ALL_KEYS = 'all';

export function ListenDrill({ drill, copy }: { drill: Drill; copy: ListenCopy }) {
  const { player, ui } = useTheory();
  const strumSpeed = useSessionStrumSpeed();

  const [selectedKey, setSelectedKey] = useState<string>(() => drill.keys?.[0] ?? ALL_KEYS);
  const [question, setQuestion] = useState<DrillQuestion | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [rightCount, setRightCount] = useState(0);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [isDone, setIsDone] = useState(false);
  const [feedback, setFeedback] = useState('');

  const [isPlaying, setIsPlaying] = useState(false);
  const playTimer = useRef<number | null>(null);
  const isInitialSpeed = useRef(true);
  const prevDrill = useRef(drill);

  useReportPlaying(isPlaying);

  const clearPlayTimer = () => {
    if (playTimer.current !== null) {
      window.clearTimeout(playTimer.current);
      playTimer.current = null;
    }
  };

  const stopPlayback = () => {
    clearPlayTimer();
    setIsPlaying(false);
    player.cancel();
  };

  useEffect(() => {
    return () => {
      clearPlayTimer();
      player.cancel();
    };
  }, [player]);

  useEffect(() => {
    if (prevDrill.current === drill) return;
    prevDrill.current = drill;
    clearPlayTimer();
    setIsPlaying(false);
    player.cancel();
    setSelectedKey(drill.keys?.[0] ?? ALL_KEYS);
    setQuestion(null);
    setPicked(null);
    setRightCount(0);
    setQuestionNumber(1);
    setIsDone(false);
    setFeedback('');
  }, [drill, player]);

  const activeKey = selectedKey === ALL_KEYS ? undefined : selectedKey;
  const drillOptions = activeKey ? { key: activeKey } : undefined;
  const examples = drill.examplesFor ? drill.examplesFor(activeKey) : drill.examples;

  const play = (sound: DrillQuestion['sound'], leadInSec = 0, speed = strumSpeed) => {
    clearPlayTimer();
    setIsPlaying(true);
    playSound(player, sound, {
      leadInSec,
      strumSpreadSec: STRUM_SPREADS[speed],
    });

    const durSec = leadInSec + soundSeconds(sound) + 0.3;
    playTimer.current = window.setTimeout(
      () => {
        setIsPlaying(false);
        playTimer.current = null;
      },
      Math.max(800, durSec * 1000),
    );
  };

  const stateRef = useRef({ question, picked, play });
  stateRef.current = { question, picked, play };

  useEffect(() => {
    if (isInitialSpeed.current) {
      isInitialSpeed.current = false;
      return;
    }
    const { question: q, picked: p, play: doPlay } = stateRef.current;
    if (q && p === null) {
      doPlay(q.sound, 0.2, strumSpeed);
    }
  }, [strumSpeed]);

  const changeKey = (nextKey: string) => {
    stopPlayback();
    setSelectedKey(nextKey);
    setQuestion(null);
    setPicked(null);
    setRightCount(0);
    setQuestionNumber(1);
    setIsDone(false);
    setFeedback('');
  };

  const startRound = () => {
    const firstQ = drill.next(Math.random, undefined, drillOptions);
    setQuestion(firstQ);
    setQuestionNumber(1);
    setRightCount(0);
    setPicked(null);
    setIsDone(false);
    setFeedback('');
    play(firstQ.sound, 0.6);
  };

  const handleAnswer = (id: string) => {
    if (picked !== null || !question) return;

    setPicked(id);
    const answerLabel = copy.answers[question.answer] ?? question.answer;
    const detail = question.detail ?? '';
    const extraVars: Record<string, string | number> = {};
    if (question.vars) {
      for (const [k, v] of Object.entries(question.vars)) {
        extraVars[k] = typeof v === 'string' && copy.answers[v] ? copy.answers[v] : v;
      }
    }
    const vars = { ...extraVars, answer: answerLabel, detail };

    if (id === question.answer) {
      setRightCount((c) => c + 1);
      setFeedback(fill(copy.right, vars));
    } else {
      if (question.compare) {
        play(question.compare, 0.3);
      }
      setFeedback(fill(copy.wrong, vars));
    }
  };

  const advance = () => {
    if (questionNumber < ROUND) {
      const nextQ = drill.next(Math.random, question ?? undefined, drillOptions);
      setQuestion(nextQ);
      setQuestionNumber((n) => n + 1);
      setPicked(null);
      setFeedback('');
      play(nextQ.sound, 0.45);
    } else {
      stopPlayback();
      setIsDone(true);
    }
  };

  const keyPicker =
    drill.keys && drill.keys.length > 0 ? (
      <div className="controls">
        <ChipGroup<string>
          label={ui.session.key}
          items={[
            ...drill.keys.map((k) => ({ value: k, text: k })),
            { value: ALL_KEYS, text: ui.session.allKeys },
          ]}
          value={selectedKey}
          onChange={changeKey}
        />
      </div>
    ) : null;

  if (!question) {
    const exampleIds = examples
      ? drill.answers.filter((id) => examples[id] !== undefined)
      : [];
    return (
      <div className="board">
        {keyPicker}
        {exampleIds.length > 0 && (
          <div className="controls">
            <div className="group" role="group" aria-label={ui.session.hearFirst}>
              <span aria-hidden="true">{ui.session.hearFirst}</span>
              {exampleIds.map((id) => (
                <Button
                  key={id}
                  ghost
                  onClick={() => play(examples![id]!, 0.1)}
                >
                  {copy.answers[id] ?? id}
                </Button>
              ))}
            </div>
            {isPlaying && (
              <Button ghost onClick={stopPlayback}>
                {ui.session.stop}
              </Button>
            )}
          </div>
        )}
        <div className="quiz">
          <Button onClick={startRound}>{ui.session.start}</Button>
        </div>
      </div>
    );
  }

  if (isDone) {
    return (
      <div className="board">
        {keyPicker}
        <p className="caption good" aria-live="polite">
          {fill(ui.session.roundScore, { right: rightCount, total: ROUND })}
        </p>
        <div className="quiz">
          <Button onClick={startRound}>{ui.session.again}</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="board">
      {keyPicker}
      <div className="quiz">
        <span className="question">{copy.ask}</span>
        <Button onClick={() => play(question.sound, 0.15)}>{ui.session.playAgain}</Button>
        {question.hintSound && (
          <Button ghost onClick={() => play(question.hintSound!, 0.1)}>
            {ui.session.hearRoot}
          </Button>
        )}
        {isPlaying && (
          <Button ghost onClick={stopPlayback}>
            {ui.session.stop}
          </Button>
        )}
        {picked !== null && picked !== question.answer && question.compare && (
          <Button ghost onClick={() => play(question.compare!, 0.15)}>
            {ui.session.compare}
          </Button>
        )}
        {isPlaying && (
          <span className="caption good" aria-live="polite">
            {ui.session.listening}
          </span>
        )}
        {picked !== null && (
          <Button onClick={advance} ghost>
            {ui.session.next}
          </Button>
        )}
        <span className="muted small">
          {fill(ui.session.questionOf, { n: questionNumber, total: ROUND })}
        </span>
      </div>
      <div className="degrees answers" role="group" aria-label={copy.ask}>
        {drill.answers.map((id) => {
          const isPicked = picked === id;
          const isRight = id === question.answer;
          const className = isPicked ? (isRight ? 'tried right' : 'tried away') : undefined;
          return (
            <button
              key={id}
              type="button"
              className={className}
              aria-pressed={isPicked}
              disabled={picked !== null}
              onClick={() => handleAnswer(id)}
            >
              <span>{copy.answers[id] ?? id}</span>
            </button>
          );
        })}
      </div>
      <p
        className={picked ? (picked === question.answer ? 'caption good' : 'caption') : 'caption'}
        aria-live="polite"
      >
        {feedback}
      </p>
    </div>
  );
}
