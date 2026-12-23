import { gameReducer, NEW_GAME, type Game } from "@/lib";
import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import BoardDiscs from "./board-discs";

const drop = (game: Game, ...columns: number[]) =>
  columns.reduce(
    (next, column) => gameReducer(next, { type: "drop", column }),
    game,
  );

function setup(game: Game) {
  const { container, rerender } = render(<BoardDiscs game={game} />);
  return {
    discs: () => container.querySelectorAll("[style*='--row']"),
    show: (next: Game) => rerender(<BoardDiscs game={next} />),
  };
}

const RED_WINS = drop(NEW_GAME, 0, 1, 0, 1, 0, 1, 0);

describe("BoardDiscs", () => {
  it.each([["next-round" as const], ["restart" as const]])(
    "keeps the old discs on %s only until they have fallen out",
    (type) => {
      const { discs, show } = setup(RED_WINS);

      show(gameReducer(RED_WINS, { type }));
      expect(discs()).toHaveLength(7);

      fireEvent.animationEnd(discs()[0]);
      expect(discs()).toHaveLength(0);
    },
  );

  it("takes a new disc while the old ones are still falling", () => {
    const { discs, show } = setup(RED_WINS);
    const next = gameReducer(RED_WINS, { type: "next-round" });

    show(next);
    show(drop(next, 3));
    expect(discs()).toHaveLength(8);

    fireEvent.animationEnd(discs()[0]);
    expect(discs()).toHaveLength(1);
  });

  it("lets the old discs finish falling when the empty board is restarted", () => {
    const { discs, show } = setup(RED_WINS);
    const next = gameReducer(RED_WINS, { type: "next-round" });

    show(next);
    show(gameReducer(next, { type: "restart" }));

    expect(discs()).toHaveLength(7);
  });

  it("does not bring the old discs back during the next round", () => {
    const { discs, show } = setup(RED_WINS);
    const next = gameReducer(RED_WINS, { type: "next-round" });
    show(next);
    fireEvent.animationEnd(discs()[0]);

    show(drop(next, 3));
    show(drop(next, 3, 4));

    expect(discs()).toHaveLength(2);
  });
});
