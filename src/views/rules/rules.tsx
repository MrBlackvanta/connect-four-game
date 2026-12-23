import { CheckIcon } from "@/components/icons";
import Link from "next/link";

function Step({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative pl-7 before:absolute before:left-0 before:font-bold before:text-black before:content-[counter(list-item)]">
      {children}
    </li>
  );
}

export default function Rules() {
  return (
    <main className="grid grow place-items-center px-5 py-10 lg:py-18">
      <div className="relative mb-8 w-full max-w-120 v-panel bg-white px-5 pt-7.5 pb-16 text-black/66 sm:px-8.5 sm:pb-14 lg:mb-0">
        <h1 className="text-center text-heading-l text-black uppercase">
          Rules
        </h1>
        <h2 className="mt-7 text-heading-s text-purple uppercase">Objective</h2>
        <p className="mt-4">
          Be the first player to connect 4 of the same colored discs in a row
          (either vertically, horizontally, or diagonally).
        </p>
        <h2 className="mt-7 text-heading-s text-purple uppercase">
          How to play
        </h2>
        <ol className="mt-4 grid gap-2.5">
          <Step>Red goes first in the first game.</Step>
          <Step>
            Players must alternate turns, and only one disc can be dropped in
            each turn.
          </Step>
          <Step>
            The game ends when there is a{" "}
            <span className="whitespace-nowrap">4-in-a-row</span> or a
            stalemate.
          </Step>
          <Step>
            The starter of the previous game goes second on the next game.
          </Step>
        </ol>
        <Link
          href="/"
          aria-label="Back to menu"
          className="absolute inset-x-0 -bottom-10 mx-auto w-fit rounded-full text-black hover:text-dark-purple focus-visible:outline-black"
        >
          <CheckIcon />
        </Link>
      </div>
    </main>
  );
}
