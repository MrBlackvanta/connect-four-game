import { boardFrom, STALEMATE } from "@/test/board";
import { describe, expect, it } from "vite-plus/test";
import { countDiscs, EMPTY_BOARD, landingCell, roundResult } from "./board";

function everyLine() {
  const lines: number[][] = [];
  for (let row = 0; row < 6; row++) {
    for (let column = 0; column < 7; column++) {
      const cell = row * 7 + column;
      if (column < 4) lines.push([cell, cell + 1, cell + 2, cell + 3]);
      if (row < 3) lines.push([cell, cell + 7, cell + 14, cell + 21]);
      if (row < 3 && column < 4)
        lines.push([cell, cell + 8, cell + 16, cell + 24]);
      if (row < 3 && column > 2)
        lines.push([cell, cell + 6, cell + 12, cell + 18]);
    }
  }
  return lines;
}

describe("landingCell", () => {
  it.each([0, 1, 2, 3, 4, 5, 6])(
    "drops to the bottom of an empty column %i",
    (column) => {
      expect(landingCell(EMPTY_BOARD, column)).toBe(35 + column);
    },
  );

  it("stacks on the discs already there", () => {
    const board = boardFrom("..r....", "..y....", "..r....");

    expect(landingCell(board, 2)).toBe(16);
    expect(landingCell(board, 1)).toBe(36);
    expect(landingCell(board, 3)).toBe(38);
  });

  it("has nowhere to land in a full column", () => {
    const board = boardFrom(...Array<string>(6).fill("r......"));

    expect(landingCell(board, 0)).toBeNull();
    expect(landingCell(board, 6)).toBe(41);
  });
});

describe("countDiscs", () => {
  it("counts one column and ignores its neighbours", () => {
    const board = boardFrom("..r....", ".ryy...");

    expect([0, 1, 2, 3, 4].map((column) => countDiscs(board, column))).toEqual([
      0, 1, 2, 1, 0,
    ]);
  });
});

describe("roundResult", () => {
  it("knows all 69 lines of four", () => {
    const lines = everyLine();

    expect(lines).toHaveLength(69);
    for (const line of lines) {
      const board = EMPTY_BOARD.map((_, cell) =>
        line.includes(cell) ? "yellow" : null,
      );
      expect(roundResult(board)).toEqual({
        kind: "win",
        disc: "yellow",
        cells: line,
      });
    }
  });

  it.each([
    ["an empty board", boardFrom()],
    ["three in a row", boardFrom("rrr....")],
    ["a line broken by the other color", boardFrom("rryrr..")],
    ["a row that wraps around the edge", boardFrom(".....rr", "rr.....")],
    [
      "a falling diagonal that wraps around the edge",
      boardFrom("......r", ".......", "r......", ".r.....", "..r...."),
    ],
    [
      "a rising diagonal that wraps around the edge",
      boardFrom("r.....r", ".....r.", "....r..", "......."),
    ],
  ])("keeps playing on %s", (_, board) => {
    expect(roundResult(board)).toBeNull();
  });

  it("returns every disc when one drop completes two lines", () => {
    const board = boardFrom("...r...", "...r...", "...r...", "rrrr...");

    expect(roundResult(board)).toEqual({
      kind: "win",
      disc: "red",
      cells: expect.arrayContaining([17, 24, 31, 35, 36, 37, 38]),
    });
  });

  it("counts five in a row as one win", () => {
    const result = roundResult(boardFrom("yyyyy.."));

    expect(result).toEqual({
      kind: "win",
      disc: "yellow",
      cells: [35, 36, 37, 38, 39],
    });
  });

  it("calls a full board without a line a draw", () => {
    expect(roundResult(boardFrom(...STALEMATE))).toEqual({ kind: "draw" });
  });

  it("keeps playing while one cell is open", () => {
    expect(roundResult(boardFrom(".ryyrry", ...STALEMATE.slice(1)))).toBeNull();
  });
});
