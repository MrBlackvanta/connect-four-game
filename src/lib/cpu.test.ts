import { boardFrom, STALEMATE } from "@/test/board";
import { describe, expect, it } from "vite-plus/test";
import { EMPTY_BOARD, landingCell, type Board, type Disc } from "./board";
import { chooseCpuColumn } from "./cpu";

const ROLLS = [0, 0.2, 0.4, 0.6, 0.8, 0.999];

function choices(board: Board, disc: Disc = "yellow") {
  const columns = ROLLS.map((roll) => chooseCpuColumn(board, disc, roll));
  return [...new Set(columns)].sort((a, b) => a - b);
}

describe("chooseCpuColumn", () => {
  it.each<[string, string[], number[]]>([
    ["completes a row", ["rr.....", "yyy.rr."], [3]],
    ["fills a gap in a row", ["rr.r...", "yy.y.rr"], [2]],
    ["completes a column", ["......y", "r.....y", "rr.r..y"], [6]],
    ["completes a diagonal", ["..yr...", ".yry...", "yrrr..."], [3]],
    ["blocks a column", ["r......", "r......", "r.y.y.y"], [0]],
    ["blocks a gap in a row", [".y.....", "rr.r..y"], [2]],
    ["blocks a diagonal", ["..ry...", ".ryr...", "ryyr..."], [3]],
    ["closes a row before it opens at both ends", ["..yy...", "..rr..."], [4]],
    ["wins now, not later", [".y.....", ".r.....", ".yyy.r."], [0, 4]],
    [
      "takes a draw over a loss",
      ["y.r.ry.", "r.yryry", "yryyyrr", "yyrrryr", "ryryrrr", "yyyryry"],
      [1, 3],
    ],
    ["opens a row at both ends when it can", ["..rr...", "..yy..."], [4]],
  ])("%s", (_, rows, columns) => {
    expect(choices(boardFrom(...rows))).toEqual(columns);
  });

  it("plays whichever side it is given", () => {
    const board = boardFrom("yyy....", "rrr....");

    expect(choices(board, "red")).toEqual([3]);
  });

  it("varies its opening between the middle columns", () => {
    expect(choices(EMPTY_BOARD)).toEqual([2, 3, 4]);
  });

  it("does not hand over the cell above its own disc", () => {
    const board = boardFrom(".rrr...", ".yry...");

    expect(choices(board)).not.toContain(0);
    expect(choices(board)).not.toContain(4);
  });

  it("still blocks one end when both are lost", () => {
    const board = boardFrom(".y.y...", ".rrr...");

    expect([0, 4]).toEqual(expect.arrayContaining(choices(board)));
  });

  it.each([
    ["one open column", [".ryyrry", ...STALEMATE.slice(1)]],
    ["two open columns", ["r.yyrr.", ...STALEMATE.slice(1)]],
    ["the last row", ["...yrry", ...STALEMATE.slice(1)]],
  ])("only plays an open column with %s left", (_, rows) => {
    const board = boardFrom(...rows);

    for (const column of choices(board)) {
      expect(landingCell(board, column)).not.toBeNull();
    }
  });
});
