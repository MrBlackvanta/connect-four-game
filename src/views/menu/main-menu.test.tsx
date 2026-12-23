import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import MainMenu from "./main-menu";

describe("MainMenu", () => {
  it("opens the outline with the game's name inside the main landmark", () => {
    render(<MainMenu />);

    expect(screen.getByRole("main")).toContainElement(
      screen.getByRole("heading", { level: 1, name: "Connect Four" }),
    );
  });

  it("offers both opponents and the rules, in that order", () => {
    render(<MainMenu />);

    const menu = screen.getByRole("navigation", { name: "Main menu" });
    const destinations = within(menu)
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")]);

    expect(destinations).toEqual([
      ["Play vs CPU", "/play/cpu"],
      ["Play vs player", "/play/player"],
      ["Game rules", "/rules"],
    ]);
  });

  it("keeps the artwork out of the links' names", () => {
    render(<MainMenu />);

    expect(screen.queryAllByRole("img")).toEqual([]);
  });
});
