import { COLUMNS, ROWS, type Board } from "@/lib";

const DISCS = { r: "red", y: "yellow", ".": null } as const;

export const STALEMATE = [
  "rryyrry",
  "yyrryyr",
  "rryyrry",
  "yyrryyr",
  "rryyrry",
  "yyrryyr",
];

export function boardFrom(...rows: string[]): Board {
  const letters = rows.join("").padStart(COLUMNS * ROWS, ".");
  return letters.split("").map((letter) => DISCS[letter as keyof typeof DISCS]);
}
