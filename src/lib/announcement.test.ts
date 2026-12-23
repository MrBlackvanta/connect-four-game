import { players } from "@/data";
import { describe, expect, it } from "vite-plus/test";
import { announcement } from "./announcement";
import { gameReducer, NEW_GAME } from "./game";

function afterDrops(...columns: number[]) {
  return columns.reduce(
    (game, column) => gameReducer(game, { type: "drop", column }),
    NEW_GAME,
  );
}

describe("announcement", () => {
  it("opens with whose turn it is", () => {
    expect(announcement(NEW_GAME, players.player)).toBe("Player 1’s turn.");
    expect(announcement(NEW_GAME, players.cpu)).toBe("Your turn.");
  });

  it("says who played where, counting rows from the bottom", () => {
    expect(announcement(afterDrops(3), players.player)).toBe(
      "Player 1 dropped a disc in column 4, row 1. Player 2’s turn.",
    );
    expect(announcement(afterDrops(3, 3), players.cpu)).toBe(
      "CPU dropped a disc in column 4, row 2. Your turn.",
    );
  });

  it("ends on the winner", () => {
    const redWins = afterDrops(0, 1, 0, 1, 0, 1, 0);

    expect(announcement(redWins, players.player)).toBe(
      "Player 1 dropped a disc in column 1, row 4. Player 1 wins.",
    );
    expect(announcement(redWins, players.cpu)).toBe(
      "You dropped a disc in column 1, row 4. You win.",
    );
  });

  it("says who ran out of time, even after they have played", () => {
    const outOfTime = gameReducer(afterDrops(0, 1), { type: "time-out" });

    expect(announcement(outOfTime, players.player)).toBe(
      "Player 1 ran out of time. Player 2 wins.",
    );
    expect(announcement(outOfTime, players.cpu)).toBe(
      "You ran out of time. CPU wins.",
    );
  });

  it("ends on a draw", () => {
    const draw = { ...afterDrops(6), result: { kind: "draw" as const } };

    expect(announcement(draw, players.player)).toBe(
      "Player 1 dropped a disc in column 7, row 1. It’s a draw.",
    );
  });
});
