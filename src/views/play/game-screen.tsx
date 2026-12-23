"use client";

import { players, type Opponent } from "@/data";
import {
  announcement,
  chooseCpuColumn,
  gameReducer,
  NEW_GAME,
  rowOf,
  winnerOf,
  type Game,
} from "@/lib";
import { useEffect, useEffectEvent, useReducer, useRef, useState } from "react";
import Band from "./band";
import Board from "./board";
import GameHeader from "./game-header";
import PauseDialog from "./pause-dialog";
import ResultCard from "./result-card";
import Scoreboard from "./scoreboard";
import TurnCard from "./turn-card";

const CPU_DELAY = 1000;

function lastRow({ lastCell, result }: Game) {
  if (lastCell === null || result?.kind === "timeout") return 0;
  return rowOf(lastCell) + 1;
}

export default function GameScreen({ opponent }: { opponent: Opponent }) {
  const [game, dispatch] = useReducer(gameReducer, NEW_GAME);
  const [paused, setPaused] = useState(false);
  const pauseDialog = useRef<HTMLDialogElement>(null);
  const columnPicker = useRef<HTMLDivElement>(null);

  const sides = players[opponent];
  const cpuToMove =
    opponent === "cpu" && game.turn === "yellow" && !game.result;

  function drop(column: number) {
    dispatch({ type: "drop", column });
  }

  const dropForCpu = useEffectEvent(() =>
    drop(chooseCpuColumn(game.board, game.turn, Math.random())),
  );

  useEffect(() => {
    if (!cpuToMove || paused) return;

    const timer = setTimeout(() => dropForCpu(), CPU_DELAY);
    return () => clearTimeout(timer);
  }, [cpuToMove, paused]);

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
    <div
      style={{ "--last-row": lastRow(game) } as React.CSSProperties}
      className="isolate flex grow flex-col v-game-fit v-game-motion"
    >
      <div className="flex flex-col items-center gap-(--gap) px-5 pt-(--gap)">
        <GameHeader onMenu={pause} onRestart={restart} />
        <div className="contents lg:grid lg:*:[grid-area:1/1]">
          <Scoreboard opponent={opponent} scores={game.scores} />
          <Board
            game={game}
            playable={!game.result && !cpuToMove}
            pickerRef={columnPicker}
            onDrop={drop}
          />
        </div>
      </div>
      <div className="relative -mt-(--turn-overlap) grow pb-9">
        <Band winner={winnerOf(game.result)} />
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
