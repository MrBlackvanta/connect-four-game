import type { Players } from "@/data";
import { columnOf, otherDisc, rowOf, ROWS } from "./board";
import type { Game } from "./game";

function lastEvent({ board, lastCell, result }: Game, players: Players) {
  if (result?.kind === "timeout") {
    return `${players[otherDisc(result.disc)].name} ran out of time. `;
  }

  const disc = lastCell === null ? null : board[lastCell];
  if (lastCell === null || !disc) return "";

  const place = `column ${columnOf(lastCell) + 1}, row ${ROWS - rowOf(lastCell)}`;
  return `${players[disc].name} dropped a disc in ${place}. `;
}

function outcome({ result, turn }: Game, players: Players) {
  if (!result) return `${players[turn].turn}.`;
  if (result.kind === "draw") return "It’s a draw.";

  const { name, verb } = players[result.disc];
  return `${name} ${verb}.`;
}

export function announcement(game: Game, players: Players) {
  return lastEvent(game, players) + outcome(game, players);
}
