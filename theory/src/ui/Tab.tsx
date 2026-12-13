/**
 * Six-line tab, string 1 on top (K0.3). Each number is a button that plays its note. Columns read
 * left to right; notes in one column sound together. Positions come from the lesson's scenes.
 * With `counts`, each column shows the count word it starts on ("1", "&") under the tab (K1.2).
 */
import { useRef, type KeyboardEvent } from 'react';
import { tabBoxWidth, useKeepInView } from '@shared/ui/tab';
import { STRINGS, type StringNumber } from '../core/fretboard';
import { useTheory } from './context';
import { stringName } from './geometry';
import { fill } from '../i18n';

export interface TabNote {
  /** Shared with the neck's dot for the same position, so both light up together. */
  readonly key: string;
  readonly string: StringNumber;
  readonly fret: number;
  readonly midi: number;
  /** Shown instead of the fret number: '7b9', 'h7', '/7~' (K6.4). */
  readonly text?: string;
  /** Sounded by the pick: a small down-stroke mark over the number (a legato note has none). */
  readonly picked?: boolean;
}

interface Props {
  readonly columns: readonly (readonly TabNote[])[];
  readonly label: string;
  /** Keys of the notes to highlight. */
  readonly active?: readonly string[];
  /** Index of the column being played, if any. */
  readonly column?: number | null;
  readonly onNote?: (note: TabNote, column: number) => void;
  /** One count word per column, drawn under the tab: where each note starts in the bar. */
  readonly counts?: readonly string[];
  /** Columns a bar line is drawn before. */
  readonly barLines?: readonly number[];
}

const LEFT = 30;
const COL = 46;
const TOP = 16;
const GAP = 20;
/** Room under the tab for count words. */
const COUNT_ROW = 22;
/** Width of a number's backing: wider for technique text such as '7b9'. */
const boxW = (n: TabNote) => tabBoxWidth(n.text ?? String(n.fret));

export function Tab({ columns, label, active = [], column = null, onNote, counts, barLines = [] }: Props) {
  const { player, ui } = useTheory();
  const width = LEFT + columns.length * COL + 12;
  const staff = TOP * 2 + 5 * GAP;
  const height = staff + (counts ? COUNT_ROW : 0);
  const y = (s: StringNumber) => TOP + (s - 1) * GAP;
  const x = (i: number) => LEFT + (i + 0.5) * COL;

  // A long tab scrolls sideways: keep the column being played in view.
  const scroller = useRef<HTMLDivElement>(null);
  useKeepInView(scroller, column === null ? null : [LEFT + column * COL, LEFT + (column + 1) * COL], width);

  const play = (n: TabNote, i: number) => {
    player.pluck(n.midi);
    onNote?.(n, i);
  };
  const onKey = (e: KeyboardEvent, n: TabNote, i: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      play(n, i);
    }
  };

  return (
    <div className="scroll" ref={scroller}>
      <svg
        className="tab"
        viewBox={`0 0 ${width} ${height}`}
        style={{ minWidth: Math.round(width * 0.7), maxWidth: Math.round(width * 1.3) }}
        role="group"
        aria-label={label}
      >
        {column !== null && (
          <rect className="tabcol" x={x(column) - COL / 2 + 4} y={4} width={COL - 8} height={height - 8} rx={6} />
        )}
        {barLines.map((i) => (
          <line key={`bar${i}`} className="tabbar" x1={LEFT + i * COL} x2={LEFT + i * COL} y1={y(1)} y2={y(6)} />
        ))}
        {counts?.map((word, i) => (
          <text key={`count${i}`} className="tabcount" x={x(i)} y={staff + COUNT_ROW / 2 - 4}>
            {word}
          </text>
        ))}
        {STRINGS.map((s) => (
          <g key={s}>
            <line className="tabline" x1={LEFT - 6} x2={width - 6} y1={y(s)} y2={y(s)} />
            <text className="tabname" x={6} y={y(s)}>
              {stringName(s)}
            </text>
          </g>
        ))}
        {columns.flatMap((notes, i) =>
          notes.map((n) => (
            <g
              key={`${i}-${n.key}`}
              className={active.includes(n.key) ? 'tabnum on' : 'tabnum'}
              role="button"
              tabIndex={0}
              aria-label={fill(ui.tabNote, { n: n.string, text: n.text ?? n.fret })}
              onClick={() => play(n, i)}
              onKeyDown={(e) => onKey(e, n, i)}
            >
              <rect x={x(i) - boxW(n) / 2} y={y(n.string) - 9} width={boxW(n)} height={18} rx={4} />
              {n.picked && <path className="tabpick" d={`M${x(i) - 4} ${y(n.string) - 10}v-4h8v4`} />}
              <text x={x(i)} y={y(n.string)}>
                {n.text ?? n.fret}
              </text>
            </g>
          )),
        )}
      </svg>
    </div>
  );
}
