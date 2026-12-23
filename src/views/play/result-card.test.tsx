import { players, type Opponent } from "@/data";
import type { RoundResult } from "@/lib";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";
import ResultCard from "./result-card";

function renderCard(result: RoundResult, opponent: Opponent) {
  const onPlayAgain = vi.fn();
  render(
    <ResultCard
      result={result}
      players={players[opponent]}
      onPlayAgain={onPlayAgain}
    />,
  );
  return onPlayAgain;
}

describe("ResultCard", () => {
  it.each<[string, RoundResult, Opponent]>([
    ["You win", { kind: "win", disc: "red", cells: [] }, "cpu"],
    ["CPU wins", { kind: "timeout", disc: "yellow" }, "cpu"],
    ["Player 2 wins", { kind: "win", disc: "yellow", cells: [] }, "player"],
    ["It’s a draw", { kind: "draw" }, "player"],
  ])("is headed “%s”", (heading, result, opponent) => {
    renderCard(result, opponent);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      new RegExp(`^${heading}$`),
    );
    expect(screen.getByRole("region", { name: heading })).toBeInTheDocument();
  });

  it("offers another round", async () => {
    const onPlayAgain = renderCard({ kind: "draw" }, "player");

    await userEvent.click(screen.getByRole("button", { name: "Play again" }));

    expect(onPlayAgain).toHaveBeenCalledOnce();
  });
});
