"use client";

import { players, type Opponent } from "@/data";
import { announcement, gameReducer, NEW_GAME } from "@/lib";
import { useReducer } from "react";
import Board from "./board";
import GameHeader from "./game-header";
import Scoreboard from "./scoreboard";
import TurnCard from "./turn-card";

export default function GameScreen({ opponent }: { opponent: Opponent }) {
  const [game, dispatch] = useReducer(gameReducer, NEW_GAME);
  const sides = players[opponent];

  return (
    <div className="isolate flex grow flex-col v-game-fit">
      <div className="flex flex-col items-center gap-(--gap) px-5 pt-(--gap)">
        <GameHeader onRestart={() => dispatch({ type: "restart" })} />
        <div className="contents lg:grid lg:*:[grid-area:1/1]">
          <Scoreboard opponent={opponent} scores={game.scores} />
          <Board
            board={game.board}
            turn={game.turn}
            playable={!game.result}
            onDrop={(column) => dispatch({ type: "drop", column })}
          />
        </div>
      </div>
      <div className="relative -mt-(--turn-overlap) grow pb-9">
        <div className="absolute inset-0 top-3 -z-10 rounded-t-band bg-dark-purple sm:top-1" />
        {!game.result && (
          <TurnCard disc={game.turn} label={sides[game.turn].turn} />
        )}
      </div>
      <output className="sr-only">{announcement(game, sides)}</output>
    </div>
  );
}
