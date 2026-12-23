import { columnOf, EMPTY_BOARD, rowOf, type Game } from "@/lib";
import { useState } from "react";

type DiscLayerProps = {
  game: Game;
  leaving?: boolean;
  onAnimationEnd?: () => void;
};

const DISC_STYLES = { red: "bg-red", yellow: "bg-yellow" };

function DiscLayer({ game, leaving = false, onAnimationEnd }: DiscLayerProps) {
  const { board, result } = game;
  const winningCells = result?.kind === "win" ? result.cells : [];

  return (
    <div
      aria-hidden="true"
      onAnimationEnd={onAnimationEnd}
      className={`absolute inset-0 grid auto-rows-(--cell) grid-cols-[repeat(7,var(--cell))] place-items-center overflow-clip rounded-[calc(var(--cell)*40/88)] p-(--board-inset) forced-color-adjust-none ${leaving ? "motion-reduce:hidden" : ""}`}
    >
      {board.map((disc, cell) => {
        if (!disc) return null;

        const order = winningCells.indexOf(cell);
        return (
          <span
            key={cell}
            style={
              {
                "--column": columnOf(cell) + 1,
                "--row": rowOf(cell) + 1,
                "--order": order,
              } as React.CSSProperties
            }
            className={`col-start-(--column) row-start-(--row) grid v-disc place-items-center ${DISC_STYLES[disc]} ${leaving ? "v-clear" : "v-drop"}`}
          >
            {order >= 0 && (
              <span
                className={`v-win-ring ${leaving ? "" : "v-pop [--pop-delay:calc(var(--landing)+var(--order)*80ms)]"}`}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}

export default function BoardDiscs({ game }: { game: Game }) {
  const [shown, setShown] = useState(game);
  const [cleared, setCleared] = useState<Game | null>(null);

  if (game !== shown) {
    setShown(game);
    if (game.board === EMPTY_BOARD && shown.board !== EMPTY_BOARD) {
      setCleared(shown);
    }
  }

  return (
    <>
      {cleared && (
        <DiscLayer
          key={cleared.turnNumber}
          game={cleared}
          leaving
          onAnimationEnd={() => setCleared(null)}
        />
      )}
      <DiscLayer game={game} />
    </>
  );
}
