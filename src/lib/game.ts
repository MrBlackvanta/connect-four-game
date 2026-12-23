import {
  EMPTY_BOARD,
  landingCell,
  otherDisc,
  roundResult,
  type Board,
  type BoardResult,
  type Disc,
} from "./board";

export type RoundResult = BoardResult | { kind: "timeout"; disc: Disc };

export type Game = {
  board: Board;
  starter: Disc;
  turn: Disc;
  turnNumber: number;
  lastCell: number | null;
  result: RoundResult | null;
  scores: Record<Disc, number>;
};

export type GameAction =
  | { type: "drop"; column: number }
  | { type: "time-out" }
  | { type: "next-round" }
  | { type: "restart" };

export const NEW_GAME: Game = {
  board: EMPTY_BOARD,
  starter: "red",
  turn: "red",
  turnNumber: 1,
  lastCell: null,
  result: null,
  scores: { red: 0, yellow: 0 },
};

export function winnerOf(result: RoundResult | null) {
  return result && result.kind !== "draw" ? result.disc : null;
}

function endRound(game: Game, result: RoundResult): Game {
  const winner = winnerOf(result);
  if (!winner) return { ...game, result };

  const scores = { ...game.scores, [winner]: game.scores[winner] + 1 };
  return { ...game, result, scores };
}

function dropDisc(game: Game, column: number): Game {
  const cell = landingCell(game.board, column);
  if (cell === null) return game;

  const board = game.board.with(cell, game.turn);
  const dropped = { ...game, board, lastCell: cell };
  const result = roundResult(board);
  if (result) return endRound(dropped, result);

  return {
    ...dropped,
    turn: otherDisc(game.turn),
    turnNumber: game.turnNumber + 1,
  };
}

function nextRound({ starter, turnNumber, scores }: Game): Game {
  const opener = otherDisc(starter);
  return {
    ...NEW_GAME,
    starter: opener,
    turn: opener,
    turnNumber: turnNumber + 1,
    scores,
  };
}

export function gameReducer(game: Game, action: GameAction): Game {
  switch (action.type) {
    case "drop":
      return game.result ? game : dropDisc(game, action.column);
    case "time-out":
      return game.result
        ? game
        : endRound(game, { kind: "timeout", disc: otherDisc(game.turn) });
    case "next-round":
      return game.result ? nextRound(game) : game;
    case "restart":
      return { ...NEW_GAME, turnNumber: game.turnNumber + 1 };
  }
}
