import { columnOf, rowOf, type Game } from "@/lib";
import type { RefObject } from "react";
import BoardLayer from "./board-layer";
import BoardTable from "./board-table";
import ColumnPicker from "./column-picker";

type BoardProps = {
  game: Game;
  playable: boolean;
  pickerRef: RefObject<HTMLDivElement | null>;
  onDrop: (column: number) => void;
};

const DISC_STYLES = { red: "bg-red", yellow: "bg-yellow" };

export default function Board({
  game,
  playable,
  pickerRef,
  onDrop,
}: BoardProps) {
  const { board, turn, result } = game;
  const winningCells = result?.kind === "win" ? result.cells : [];

  return (
    <div className="relative aspect-632/584 h-(--board)">
      <BoardLayer className="translate-y-2.5 fill-black" />
      <div
        aria-hidden="true"
        className="absolute top-(--board-inset) left-(--board-inset) grid auto-rows-(--cell) grid-cols-[repeat(7,var(--cell))] place-items-center"
      >
        {board.map(
          (disc, cell) =>
            disc && (
              <span
                key={cell}
                style={
                  {
                    "--column": columnOf(cell) + 1,
                    "--row": rowOf(cell) + 1,
                  } as React.CSSProperties
                }
                className={`col-start-(--column) row-start-(--row) grid v-disc place-items-center ${DISC_STYLES[disc]}`}
              >
                {winningCells.includes(cell) && <span className="v-win-ring" />}
              </span>
            ),
        )}
      </div>
      <BoardLayer className="fill-white" />
      <ColumnPicker
        ref={pickerRef}
        board={board}
        turn={turn}
        playable={playable}
        onDrop={onDrop}
      />
      <BoardTable board={board} />
    </div>
  );
}
