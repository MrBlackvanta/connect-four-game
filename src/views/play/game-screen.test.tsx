import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import GameScreen from "./game-screen";

const column = (number: number) =>
  screen.getByRole("button", { name: new RegExp(`^Column ${number},`) });

async function drop(...numbers: number[]) {
  const user = userEvent.setup();
  for (const number of numbers) await user.click(column(number));
}

function cellAt(row: number, number: number) {
  const line = screen.getByRole("row", { name: new RegExp(`^Row ${row} `) });
  return within(line).getAllByRole("cell")[number - 1];
}

function scores() {
  return screen
    .getAllByRole("term")
    .map((term, index) => [
      term.textContent,
      screen.getAllByRole("definition")[index].textContent,
    ]);
}

const RED_WINS = [1, 2, 1, 2, 1, 2, 1];

describe("GameScreen", () => {
  it("opens on an empty board with player 1 to play", () => {
    render(<GameScreen opponent="player" />);

    expect(screen.getAllByRole("cell", { name: "Empty" })).toHaveLength(42);
    expect(screen.getByText("Player 1’s turn")).toBeInTheDocument();
    expect(scores()).toEqual([
      ["Player 1", "0"],
      ["Player 2", "0"],
    ]);
  });

  it("names the sides after you and the computer in that match", () => {
    render(<GameScreen opponent="cpu" />);

    expect(screen.getByText("Your turn")).toBeInTheDocument();
    expect(scores()).toEqual([
      ["You", "0"],
      ["CPU", "0"],
    ]);
  });

  it("stacks discs from the bottom and passes the turn", async () => {
    render(<GameScreen opponent="player" />);

    await drop(4);

    expect(cellAt(1, 4)).toHaveTextContent("Red");
    expect(screen.getByText("Player 2’s turn")).toBeInTheDocument();

    await drop(4);

    expect(cellAt(2, 4)).toHaveTextContent("Yellow");
    expect(screen.getByText("Player 1’s turn")).toBeInTheDocument();
    expect(column(4)).toHaveAccessibleName("Column 4, 2 of 6 filled");
    expect(column(3)).toHaveAccessibleName("Column 3, 0 of 6 filled");
  });

  it("announces every move", async () => {
    render(<GameScreen opponent="player" />);

    await drop(4);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Player 1 dropped a disc in column 4, row 1. Player 2’s turn.",
    );
  });

  it("closes a full column without spending the turn", async () => {
    render(<GameScreen opponent="player" />);

    await drop(1, 1, 1, 1, 1, 1);

    expect(column(1)).toHaveAccessibleName("Column 1, full");
    expect(column(1)).toHaveAttribute("aria-disabled", "true");
    expect(column(2)).not.toHaveAttribute("aria-disabled");

    await drop(1);

    expect(screen.getByText("Player 1’s turn")).toBeInTheDocument();
  });

  it("scores a win and stops the round", async () => {
    render(<GameScreen opponent="player" />);

    await drop(...RED_WINS);

    expect(scores()).toEqual([
      ["Player 1", "1"],
      ["Player 2", "0"],
    ]);
    expect(screen.getByRole("status")).toHaveTextContent("Player 1 wins.");
    expect(screen.queryByText(/’s turn$/)).not.toBeInTheDocument();
    for (const number of [1, 2, 3, 4, 5, 6, 7]) {
      expect(column(number)).toHaveAttribute("aria-disabled", "true");
    }

    await drop(3);

    expect(cellAt(1, 3)).toHaveTextContent("Empty");
  });

  it("clears the board and both scores on restart", async () => {
    render(<GameScreen opponent="player" />);
    await drop(...RED_WINS);

    await userEvent.click(screen.getByRole("button", { name: "Restart" }));

    expect(screen.getAllByRole("cell", { name: "Empty" })).toHaveLength(42);
    expect(screen.getByText("Player 1’s turn")).toBeInTheDocument();
    expect(scores()).toEqual([
      ["Player 1", "0"],
      ["Player 2", "0"],
    ]);
  });

  it("opens the next round with the other player, on the column picker", async () => {
    render(<GameScreen opponent="player" />);
    await drop(...RED_WINS);

    await userEvent.click(screen.getByRole("button", { name: "Play again" }));

    expect(screen.getAllByRole("cell", { name: "Empty" })).toHaveLength(42);
    expect(screen.getByText("Player 2’s turn")).toBeInTheDocument();
    expect(column(1)).toHaveFocus();
    expect(column(1)).not.toHaveAttribute("aria-disabled");
    expect(scores()).toEqual([
      ["Player 1", "1"],
      ["Player 2", "0"],
    ]);
  });
});

describe("GameScreen clock", () => {
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }));
  const wait = (seconds: number) =>
    act(() => vi.advanceTimersByTime(seconds * 1000));

  function start(opponent: "cpu" | "player" = "player") {
    vi.useFakeTimers();
    render(<GameScreen opponent={opponent} />);
  }

  afterEach(() => {
    vi.useRealTimers();
  });

  it("gives every turn a fresh 30 seconds", async () => {
    start();
    await wait(12);
    expect(screen.getByRole("timer")).toHaveTextContent("18s");

    fireEvent.click(column(4));

    expect(screen.getByRole("timer")).toHaveTextContent("30s");
    await wait(1);
    expect(screen.getByRole("timer")).toHaveTextContent("29s");
  });

  it("hands the round to the other player when the time is up", async () => {
    start();
    await wait(29);
    expect(screen.queryByRole("region")).not.toBeInTheDocument();

    await wait(1);

    expect(
      screen.getByRole("region", { name: "Player 2 wins" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Player 1 ran out of time. Player 2 wins.",
    );
    expect(screen.queryByRole("timer")).not.toBeInTheDocument();
    expect(scores()).toEqual([
      ["Player 1", "0"],
      ["Player 2", "1"],
    ]);
  });

  it("warns at 10 and 5 seconds only", async () => {
    start();
    await wait(19);
    expect(screen.queryByText(/seconds left/)).not.toBeInTheDocument();

    await wait(1);
    expect(screen.getByText("10 seconds left.")).toBeInTheDocument();
    await wait(4);
    expect(screen.getByText("10 seconds left.")).toBeInTheDocument();
    await wait(1);
    expect(screen.getByText("5 seconds left.")).toBeInTheDocument();
  });

  it("starts over on Restart, even on the opening turn", async () => {
    start();
    await wait(20);

    click("Restart");

    expect(screen.getByRole("timer")).toHaveTextContent("30s");
  });

  it.each([
    ["Continue game", () => click("Continue game")],
    [
      "Escape",
      () => fireEvent.keyDown(document.activeElement!, { key: "Escape" }),
    ],
  ])("holds while the menu is open and resumes on %s", async (_, resume) => {
    start();
    await wait(10);

    click("Menu");
    expect(screen.getByRole("dialog", { name: "Pause" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continue game" })).toHaveFocus();
    await wait(60);
    expect(screen.getByRole("timer")).toHaveTextContent("20s");

    resume();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await wait(1);
    expect(screen.getByRole("timer")).toHaveTextContent("19s");
  });

  it("restarts from the menu with the clock running", async () => {
    start();
    fireEvent.click(column(4));
    await wait(10);
    click("Menu");

    const menu = within(screen.getByRole("dialog"));
    fireEvent.click(menu.getByRole("button", { name: "Restart" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getAllByRole("cell", { name: "Empty" })).toHaveLength(42);
    expect(screen.getByRole("timer")).toHaveTextContent("30s");
    await wait(1);
    expect(screen.getByRole("timer")).toHaveTextContent("29s");
  });

  it("quits to the main menu", () => {
    start();
    click("Menu");

    expect(screen.getByRole("link", { name: "Quit game" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
