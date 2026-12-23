import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Home from "./page";

describe("Home", () => {
  it("opens the outline with the game's name inside the main landmark", () => {
    render(<Home />);

    expect(screen.getByRole("main")).toContainElement(
      screen.getByRole("heading", { level: 1, name: "Connect Four" }),
    );
  });
});
