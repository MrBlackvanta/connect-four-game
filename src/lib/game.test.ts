import { boardFrom, STALEMATE } from "@/test/board";
import { describe, expect, it } from "vite-plus/test";
import { gameReducer, NEW_GAME, type Game } from "./game";

function play(columns: number[], from: Game = NEW_GAME) {
  return columns.reduce(
    (game, column) => gameReducer(game, { type: "drop", column }),
    from,
  );
}

const RED_WINS = [0, 1, 0, 1, 0, 1, 0];
const YELLOW_WINS = [0, 1, 0, 1, 0, 1, 2, 1];

describe("gameReducer", () => {
  it("lets red open and then alternates", () => {
    expect(NEW_GAME.turn).toBe("red");

    const game = play([3, 3, 4]);

    expect(game.turn).toBe("yellow");
    expect(game.board[38]).toBe("red");
    expect(game.board[31]).toBe("yellow");
    expect(game.board[39]).toBe("red");
  });

  it("remembers where the last disc landed", () => {
    expect(NEW_GAME.lastCell).toBeNull();
    expect(play([3, 3]).lastCell).toBe(31);
  });

  it("does not spend a turn on a full column", () => {
    const full = play([0, 0, 0, 0, 0, 0]);

    expect(full.turn).toBe("red");
    expect(play([0], full)).toBe(full);
  });

  it.each([
    ["red", RED_WINS, { red: 1, yellow: 0 }],
    ["yellow", YELLOW_WINS, { red: 0, yellow: 1 }],
  ])("gives %s one point for a win", (disc, columns, scores) => {
    const game = play(columns);

    expect(game.result).toMatchObject({ kind: "win", disc });
    expect(game.scores).toEqual(scores);
  });

  it("ignores discs dropped after the round is over", () => {
    const over = play(RED_WINS);

    expect(play([4], over)).toBe(over);
  });

  it("leaves the scores alone on a draw", () => {
    const oneDropFromFull: Game = {
      ...NEW_GAME,
      board: boardFrom(".ryyrry", ...STALEMATE.slice(1)),
      scores: { red: 2, yellow: 3 },
    };

    const game = play([0], oneDropFromFull);

    expect(game.result).toEqual({ kind: "draw" });
    expect(game.scores).toEqual({ red: 2, yellow: 3 });
  });

  it("restarts with a clean board, no score and red to play", () => {
    expect(gameReducer(play(YELLOW_WINS), { type: "restart" })).toEqual(
      NEW_GAME,
    );
  });
});
