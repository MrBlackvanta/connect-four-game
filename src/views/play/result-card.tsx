import type { Players } from "@/data";
import type { RoundResult } from "@/lib";
import { useId } from "react";

type ResultCardProps = {
  result: RoundResult;
  players: Players;
  onPlayAgain: () => void;
};

function headline(result: RoundResult, players: Players) {
  if (result.kind === "draw") return { lead: "It’s a", outcome: "draw" };

  const { name, verb } = players[result.disc];
  return { lead: name, outcome: verb };
}

export default function ResultCard({
  result,
  players,
  onPlayAgain,
}: ResultCardProps) {
  const id = useId();
  const { lead, outcome } = headline(result, players);

  return (
    <section
      aria-labelledby={id}
      className="mx-auto mt-0.75 mb-0.5 grid h-40 w-71.25 v-pop content-center justify-items-center v-card bg-white text-center text-black [--pop-delay:var(--landing)]"
    >
      <h2 id={id} className="text-heading-xs uppercase">
        {lead} <span className="-mt-1.25 block text-heading-l">{outcome}</span>
      </h2>
      <button
        type="button"
        onClick={onPlayAgain}
        className="v-pill px-5.5 text-white focus-visible:outline-black"
      >
        Play again
      </button>
    </section>
  );
}
