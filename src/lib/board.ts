export const COLUMNS = 7;
export const ROWS = 6;

export type Disc = "red" | "yellow";
export type Board = readonly (Disc | null)[];

export type BoardResult =
  | { kind: "win"; disc: Disc; cells: number[] }
  | { kind: "draw" };

export const EMPTY_BOARD: Board = Array<null>(COLUMNS * ROWS).fill(null);

const DIRECTIONS = [
  { down: 0, right: 1 },
  { down: 1, right: 0 },
  { down: 1, right: 1 },
  { down: 1, right: -1 },
];

export const LINES = EMPTY_BOARD.flatMap((_, start) =>
  DIRECTIONS.flatMap(({ down, right }) => {
    const lastRow = rowOf(start) + 3 * down;
    const lastColumn = columnOf(start) + 3 * right;
    if (lastRow >= ROWS || lastColumn < 0 || lastColumn >= COLUMNS) return [];

    const step = down * COLUMNS + right;
    return [[start, start + step, start + 2 * step, start + 3 * step]];
  }),
);

export function rowOf(cell: number) {
  return Math.floor(cell / COLUMNS);
}

export function columnOf(cell: number) {
  return cell % COLUMNS;
}

export function otherDisc(disc: Disc): Disc {
  return disc === "red" ? "yellow" : "red";
}

export function landingCell(board: Board, column: number) {
  for (let row = ROWS - 1; row >= 0; row--) {
    const cell = row * COLUMNS + column;
    if (board[cell] === null) return cell;
  }
  return null;
}

export function countDiscs(board: Board, column: number) {
  return board.filter((disc, cell) => disc && columnOf(cell) === column).length;
}

export function roundResult(board: Board): BoardResult | null {
  const lines = LINES.filter(
    ([first, ...rest]) =>
      board[first] && rest.every((cell) => board[cell] === board[first]),
  );
  const disc = lines.length > 0 ? board[lines[0][0]] : null;

  if (disc) return { kind: "win", disc, cells: [...new Set(lines.flat())] };
  return board.includes(null) ? null : { kind: "draw" };
}
