"use client";

import { players, type Opponent } from "@/data";
import { announcement, gameReducer, NEW_GAME, winnerOf } from "@/lib";
import { useReducer, useRef, useState } from "react";
import Board from "./board";
import GameHeader from "./game-header";
import PauseDialog from "./pause-dialog";
import ResultCard from "./result-card";
import Scoreboard from "./scoreboard";
import TurnCard from "./turn-card";

const BAND_STYLES = { red: "bg-red", yellow: "bg-yellow" };

export default function GameScreen({ opponent }: { opponent: Opponent }) {
  const [game, dispatch] = useReducer(gameReducer, NEW_GAME);
  const [paused, setPaused] = useState(false);
  const pauseDialog = useRef<HTMLDialogElement>(null);
  const columnPicker = useRef<HTMLDivElement>(null);

  const sides = players[opponent];
  const winner = winnerOf(game.result);

  function pause() {
    setPaused(true);
    pauseDialog.current?.showModal();
  }

  function restart() {
    dispatch({ type: "restart" });
  }

  function playAgain() {
    columnPicker.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus();
    dispatch({ type: "next-round" });
  }

  return (
    <div className="isolate flex grow flex-col v-game-fit">
      <div className="flex flex-col items-center gap-(--gap) px-5 pt-(--gap)">
        <GameHeader onMenu={pause} onRestart={restart} />
        <div className="contents lg:grid lg:*:[grid-area:1/1]">
          <Scoreboard opponent={opponent} scores={game.scores} />
          <Board
            game={game}
            pickerRef={columnPicker}
            onDrop={(column) => dispatch({ type: "drop", column })}
          />
        </div>
      </div>
      <div className="relative -mt-(--turn-overlap) grow pb-9">
        <div
          data-winner={winner ?? undefined}
          className={`absolute inset-0 top-3 -z-10 rounded-t-band sm:top-1 ${winner ? BAND_STYLES[winner] : "bg-dark-purple"}`}
        />
        {game.result ? (
          <ResultCard
            result={game.result}
            players={sides}
            onPlayAgain={playAgain}
          />
        ) : (
          <TurnCard
            key={game.turnNumber}
            disc={game.turn}
            label={sides[game.turn].turn}
            paused={paused}
            onTimeOut={() => dispatch({ type: "time-out" })}
          />
        )}
      </div>
      <output className="sr-only">{announcement(game, sides)}</output>
      <PauseDialog
        ref={pauseDialog}
        onRestart={restart}
        onClose={() => setPaused(false)}
      />
    </div>
  );
}
