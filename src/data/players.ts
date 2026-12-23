import type { Disc } from "@/lib";
import type { Opponent } from "./opponents";

export type Player = {
  name: string;
  turn: string;
  verb: "win" | "wins";
};

export type Players = Record<Disc, Player>;

export const players: Record<Opponent, Players> = {
  cpu: {
    red: { name: "You", turn: "Your turn", verb: "win" },
    yellow: { name: "CPU", turn: "CPU’s turn", verb: "wins" },
  },
  player: {
    red: { name: "Player 1", turn: "Player 1’s turn", verb: "wins" },
    yellow: { name: "Player 2", turn: "Player 2’s turn", verb: "wins" },
  },
};
