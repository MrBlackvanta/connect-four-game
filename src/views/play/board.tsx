import { columnOf, rowOf, type Board as BoardCells, type Disc } from "@/lib";
import BoardLayer from "./board-layer";
import BoardTable from "./board-table";
import ColumnPicker from "./column-picker";

type BoardProps = {
  board: BoardCells;
  turn: Disc;
  playable: boolean;
  onDrop: (column: number) => void;
};

const DISC_STYLES = { red: "bg-red", yellow: "bg-yellow" };

export default function Board({ board, turn, playable, onDrop }: BoardProps) {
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
                className={`col-start-(--column) row-start-(--row) v-disc ${DISC_STYLES[disc]}`}
              />
            ),
        )}
      </div>
      <BoardLayer className="fill-white" />
      <ColumnPicker
        board={board}
        turn={turn}
        playable={playable}
        onDrop={onDrop}
      />
      <BoardTable board={board} />
    </div>
  );
}
