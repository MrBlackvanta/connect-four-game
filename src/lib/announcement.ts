import type { Players } from "@/data";
import { columnOf, rowOf, ROWS } from "./board";
import type { Game } from "./game";

function outcome({ result, turn }: Game, players: Players) {
  if (!result) return `${players[turn].turn}.`;
  if (result.kind === "draw") return "It’s a draw.";

  const { name, verb } = players[result.disc];
  return `${name} ${verb}.`;
}

export function announcement(game: Game, players: Players) {
  const { board, lastCell } = game;
  const disc = lastCell === null ? null : board[lastCell];
  if (lastCell === null || !disc) return outcome(game, players);

  const place = `column ${columnOf(lastCell) + 1}, row ${ROWS - rowOf(lastCell)}`;
  return `${players[disc].name} dropped a disc in ${place}. ${outcome(game, players)}`;
}
