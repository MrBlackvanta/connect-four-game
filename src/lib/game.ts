import {
  EMPTY_BOARD,
  landingCell,
  otherDisc,
  roundResult,
  type Board,
  type Disc,
  type RoundResult,
} from "./board";

export type Game = {
  board: Board;
  turn: Disc;
  lastCell: number | null;
  result: RoundResult | null;
  scores: Record<Disc, number>;
};

export type GameAction = { type: "drop"; column: number } | { type: "restart" };

export const NEW_GAME: Game = {
  board: EMPTY_BOARD,
  turn: "red",
  lastCell: null,
  result: null,
  scores: { red: 0, yellow: 0 },
};

function dropDisc(game: Game, column: number): Game {
  const cell = landingCell(game.board, column);
  if (cell === null || game.result) return game;

  const board = game.board.with(cell, game.turn);
  const result = roundResult(board);
  if (!result) {
    return { ...game, board, lastCell: cell, turn: otherDisc(game.turn) };
  }

  const scores =
    result.kind === "win"
      ? { ...game.scores, [result.disc]: game.scores[result.disc] + 1 }
      : game.scores;
  return { ...game, board, lastCell: cell, result, scores };
}

export function gameReducer(game: Game, action: GameAction): Game {
  switch (action.type) {
    case "drop":
      return dropDisc(game, action.column);
    case "restart":
      return NEW_GAME;
  }
}
