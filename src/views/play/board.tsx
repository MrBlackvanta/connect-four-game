import type { Game } from "@/lib";
import type { RefObject } from "react";
import BoardDiscs from "./board-discs";
import BoardLayer from "./board-layer";
import BoardTable from "./board-table";
import ColumnPicker from "./column-picker";

type BoardProps = {
  game: Game;
  playable: boolean;
  pickerRef: RefObject<HTMLDivElement | null>;
  onDrop: (column: number) => void;
};

export default function Board({
  game,
  playable,
  pickerRef,
  onDrop,
}: BoardProps) {
  return (
    <div className="relative aspect-632/584 h-(--board)">
      <BoardLayer className="translate-y-2.5 fill-black" />
      <BoardDiscs game={game} />
      <BoardLayer className="fill-white" />
      <ColumnPicker
        ref={pickerRef}
        board={game.board}
        turn={game.turn}
        playable={playable}
        onDrop={onDrop}
      />
      <BoardTable board={game.board} />
    </div>
  );
}
