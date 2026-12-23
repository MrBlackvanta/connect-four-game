import {
  landingCell,
  LINES,
  otherDisc,
  roundResult,
  type Board,
  type Disc,
} from "./board";

const LOOKAHEAD = 4;
const CLOSE_ENOUGH = 2;

const CENTRE_FIRST = [3, 2, 4, 1, 5, 0, 6];
const LINE_VALUES = [0, 1, 5, 25, 0];
const WIN = 10_000;

function movesFor(board: Board, disc: Disc) {
  return CENTRE_FIRST.flatMap((column) => {
    const cell = landingCell(board, column);
    return cell === null ? [] : [{ column, board: board.with(cell, disc) }];
  });
}

function evaluate(board: Board, disc: Disc) {
  const count = (line: number[], side: Disc) =>
    line.filter((cell) => board[cell] === side).length;

  return LINES.reduce((score, line) => {
    const own = count(line, disc);
    const theirs = count(line, otherDisc(disc));
    if (own > 0 && theirs > 0) return score;
    return score + LINE_VALUES[own] - LINE_VALUES[theirs];
  }, 0);
}

function search(
  board: Board,
  disc: Disc,
  depth: number,
  alpha: number,
  beta: number,
) {
  const result = roundResult(board);
  if (result?.kind === "draw") return 0;
  if (result) return evaluate(board, disc) - WIN * (depth + 1);
  if (depth === 0) return evaluate(board, disc);

  let best = alpha;
  for (const move of movesFor(board, disc)) {
    const reply = search(move.board, otherDisc(disc), depth - 1, -beta, -best);
    best = Math.max(best, -reply);
    if (best >= beta) break;
  }
  return best;
}

export function chooseCpuColumn(board: Board, disc: Disc, roll: number) {
  const moves = movesFor(board, disc).map((move) => {
    const reply = search(
      move.board,
      otherDisc(disc),
      LOOKAHEAD - 1,
      -Infinity,
      Infinity,
    );
    return { column: move.column, score: -reply };
  });
  const best = Math.max(...moves.map(({ score }) => score));
  const choices = moves.filter(({ score }) => best - score <= CLOSE_ENOUGH);

  return choices[Math.floor(roll * choices.length)].column;
}
