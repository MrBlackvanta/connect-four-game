import { MarkerIcon } from "@/components/icons";
import { COLUMNS, countDiscs, ROWS, type Board, type Disc } from "@/lib";
import { useState, type RefObject } from "react";

type ColumnPickerProps = {
  ref: RefObject<HTMLDivElement | null>;
  board: Board;
  turn: Disc;
  playable: boolean;
  onDrop: (column: number) => void;
};

const MARKER_STYLES = { red: "text-red", yellow: "text-yellow" };

const LAST_COLUMN = COLUMNS - 1;
const MIDDLE_COLUMN = LAST_COLUMN / 2;

function columnLabel(column: number, discs: number) {
  const state = discs === ROWS ? "full" : `${discs} of ${ROWS} filled`;
  return `Column ${column + 1}, ${state}`;
}

function columnForKey(key: string, column: number) {
  switch (key) {
    case "ArrowLeft":
      return Math.max(column - 1, 0);
    case "ArrowRight":
      return Math.min(column + 1, LAST_COLUMN);
    case "Home":
      return 0;
    case "End":
      return LAST_COLUMN;
    default:
      return null;
  }
}

export default function ColumnPicker({
  ref,
  board,
  turn,
  playable,
  onDrop,
}: ColumnPickerProps) {
  const [aimed, setAimed] = useState<number | null>(null);
  const [tabStop, setTabStop] = useState(MIDDLE_COLUMN);

  const columns = Array.from({ length: COLUMNS }, (_, column) => {
    const discs = countDiscs(board, column);
    return { discs, open: playable && discs < ROWS };
  });

  function handleKeyDown(event: React.KeyboardEvent, column: number) {
    if (event.key === "Enter" && event.repeat) event.preventDefault();
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    const target = columnForKey(event.key, column);
    if (target === null) return;

    event.preventDefault();
    ref.current?.querySelectorAll("button")[target].focus();
  }

  return (
    <>
      {aimed !== null && columns[aimed].open && (
        <span
          style={{ "--column": aimed } as React.CSSProperties}
          className={`absolute bottom-full left-(--board-inset) mb-1.25 w-(--cell) translate-x-[calc(var(--column)*100%)] motion-safe:transition-transform motion-safe:duration-150 ${MARKER_STYLES[turn]}`}
        >
          <MarkerIcon className="mx-auto h-auto w-[43%]" />
        </span>
      )}
      <div
        ref={ref}
        role="toolbar"
        aria-label="Drop a disc"
        className="absolute inset-y-0 left-(--board-inset) grid grid-cols-[repeat(7,var(--cell))]"
      >
        {columns.map(({ discs, open }, column) => (
          <button
            key={column}
            type="button"
            tabIndex={column === tabStop ? 0 : -1}
            aria-label={columnLabel(column, discs)}
            aria-disabled={!open || undefined}
            onClick={open ? () => onDrop(column) : undefined}
            onKeyDown={(event) => handleKeyDown(event, column)}
            onFocus={(event) => {
              setTabStop(column);
              if (event.currentTarget.matches(":focus-visible"))
                setAimed(column);
            }}
            onBlur={() => setAimed(null)}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setAimed(column);
            }}
            onPointerLeave={() => setAimed(null)}
            className="touch-manipulation rounded-panel -outline-offset-2 focus-visible:outline-black aria-disabled:cursor-default"
          />
        ))}
      </div>
    </>
  );
}
