import { boardFrom, STALEMATE } from "@/test/board";
import { describe, expect, it } from "vite-plus/test";
import { gameReducer, NEW_GAME, winnerOf, type Game } from "./game";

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

  it.each([
    ["red", [], "yellow", { red: 0, yellow: 1 }],
    ["yellow", [3], "red", { red: 1, yellow: 0 }],
  ])(
    "gives the round to the other side when %s runs out of time",
    (_, columns, winner, scores) => {
      const game = gameReducer(play(columns), { type: "time-out" });

      expect(game.result).toEqual({ kind: "timeout", disc: winner });
      expect(game.scores).toEqual(scores);
    },
  );

  it("does not run out of time after the round is over", () => {
    const over = play(RED_WINS);

    expect(gameReducer(over, { type: "time-out" })).toBe(over);
  });

  it("clears the board for the next round and keeps the scores", () => {
    const next = gameReducer(play(YELLOW_WINS), { type: "next-round" });

    expect(next).toMatchObject({
      board: NEW_GAME.board,
      lastCell: null,
      result: null,
      scores: { red: 0, yellow: 1 },
    });
  });

  it("swaps who opens every round, whoever won the last one", () => {
    const openers = [];
    let game = NEW_GAME;
    for (let round = 1; round <= 4; round++) {
      openers.push(game.turn);
      game = gameReducer(game, { type: "time-out" });
      game = gameReducer(game, { type: "next-round" });
    }

    expect(openers).toEqual(["red", "yellow", "red", "yellow"]);
  });

  it("cannot skip a round that is still being played", () => {
    const midRound = play([3, 3]);

    expect(gameReducer(midRound, { type: "next-round" })).toBe(midRound);
  });

  it("restarts with a clean board, no score and red to play", () => {
    const secondRound = gameReducer(play(YELLOW_WINS), { type: "next-round" });

    const { turnNumber: _, ...fresh } = NEW_GAME;
    expect(gameReducer(secondRound, { type: "restart" })).toMatchObject(fresh);
  });

  it("gives every turn a number of its own, so its clock starts over", () => {
    const steps = [
      play([3]),
      gameReducer(play(RED_WINS), { type: "next-round" }),
      gameReducer(NEW_GAME, { type: "restart" }),
    ];

    expect(steps[0].turnNumber).toBe(2);
    expect(steps[1].turnNumber).toBe(8);
    expect(steps[2].turnNumber).toBe(2);
    expect(play([0], play([0, 0, 0, 0, 0, 0])).turnNumber).toBe(7);
  });
});

describe("winnerOf", () => {
  it.each([
    [null, null],
    [{ kind: "draw" as const }, null],
    [{ kind: "win" as const, disc: "red" as const, cells: [] }, "red"],
    [{ kind: "timeout" as const, disc: "yellow" as const }, "yellow"],
  ])("reads %o as %s", (result, winner) => {
    expect(winnerOf(result)).toBe(winner);
  });
});
