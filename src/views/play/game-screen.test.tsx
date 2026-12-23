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

describe("GameScreen motion", () => {
  const lastRow = (container: HTMLElement) =>
    container
      .querySelector<HTMLElement>("[style*='--last-row']")!
      .style.getPropertyValue("--last-row");
  const winner = (container: HTMLElement) =>
    container.querySelectorAll("[data-winner]").length;

  it("times the result by how far the last disc falls", async () => {
    const { container } = render(<GameScreen opponent="player" />);
    expect(lastRow(container)).toBe("0");

    await drop(4);
    expect(lastRow(container)).toBe("6");

    await drop(4);
    expect(lastRow(container)).toBe("5");
  });

  it("does not wait for a disc when the time runs out", async () => {
    vi.useFakeTimers();
    const { container } = render(<GameScreen opponent="player" />);
    fireEvent.click(column(4));

    await act(() => vi.advanceTimersByTime(30_000));
    vi.useRealTimers();

    expect(screen.getByRole("region")).toBeInTheDocument();
    expect(lastRow(container)).toBe("0");
  });

  it("colours the page for a winner only", async () => {
    const { container } = render(<GameScreen opponent="player" />);
    expect(winner(container)).toBe(0);

    await drop(...RED_WINS);
    expect(winner(container)).toBe(1);

    await userEvent.click(screen.getByRole("button", { name: "Play again" }));
    expect(winner(container)).toBe(0);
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

describe("GameScreen against the computer", () => {
  const wait = (seconds: number) =>
    act(() => vi.advanceTimersByTime(seconds * 1000));
  const discs = () =>
    screen.getAllByRole("cell", { name: /Red|Yellow/ }).length;

  function start() {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0);
    render(<GameScreen opponent="cpu" />);
  }

  afterEach(() => {
    vi.useRealTimers();
  });

  it("answers after a moment, then hands the turn back", async () => {
    start();
    fireEvent.click(column(4));
    expect(screen.getByText("CPU’s turn")).toBeInTheDocument();

    await wait(0.9);
    expect(discs()).toBe(1);

    await wait(0.1);
    expect(discs()).toBe(2);
    expect(screen.getByText("Your turn")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      /^CPU dropped a disc in column \d, row \d\. Your turn\.$/,
    );

    await wait(5);
    expect(discs()).toBe(2);
  });

  it("does not take a disc from you while it is thinking", async () => {
    start();
    fireEvent.click(column(4));

    expect(column(1)).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(column(1));
    expect(discs()).toBe(1);

    await wait(1);
    expect(column(1)).not.toHaveAttribute("aria-disabled");
  });

  it("stops thinking while the menu is open", async () => {
    start();
    fireEvent.click(column(4));
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));

    await wait(10);
    expect(discs()).toBe(1);

    fireEvent.click(screen.getByRole("button", { name: "Continue game" }));
    await wait(1);
    expect(discs()).toBe(2);
  });

  it("drops its move when you restart on its turn", async () => {
    start();
    fireEvent.click(column(4));

    fireEvent.click(screen.getByRole("button", { name: "Restart" }));
    await wait(5);

    expect(screen.getAllByRole("cell", { name: "Empty" })).toHaveLength(42);
    expect(screen.getByText("Your turn")).toBeInTheDocument();
  });

  it("opens every second round", async () => {
    start();
    await wait(30);
    expect(
      screen.getByRole("region", { name: "CPU wins" }),
    ).toBeInTheDocument();
    await wait(5);
    expect(screen.getAllByRole("cell", { name: "Empty" })).toHaveLength(42);

    fireEvent.click(screen.getByRole("button", { name: "Play again" }));
    expect(screen.getByText("CPU’s turn")).toBeInTheDocument();
    await wait(1);

    expect(cellAt(1, 4)).toHaveTextContent("Yellow");
    expect(screen.getByText("Your turn")).toBeInTheDocument();
  });
  it("also opens the round after one it has won", async () => {
    start();
    for (const number of [1, 7, 1, 7, 1, 7]) {
      fireEvent.click(column(number));
      await wait(1);
    }
    expect(screen.getByRole("status")).toHaveTextContent(
      /^CPU dropped a disc .* CPU wins\.$/,
    );

    fireEvent.click(screen.getByRole("button", { name: "Play again" }));
    await wait(1);

    expect(discs()).toBe(1);
    expect(screen.getByText("Your turn")).toBeInTheDocument();
  });
});
