import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Rules from "./rules";

describe("Rules", () => {
  it("outlines the page as one title over its two topics", () => {
    render(<Rules />);

    const outline = screen
      .getAllByRole("heading")
      .map((heading) => [heading.tagName, heading.textContent]);

    expect(outline).toEqual([
      ["H1", "Rules"],
      ["H2", "Objective"],
      ["H2", "How to play"],
    ]);
  });

  it("numbers the four steps through an ordered list", () => {
    render(<Rules />);

    const steps = screen.getAllByRole("listitem");

    expect(screen.getByRole("list").tagName).toBe("OL");
    expect(steps).toHaveLength(4);
    expect(steps[0]).toHaveTextContent("Red goes first in the first game.");
    expect(steps[3]).toHaveTextContent(
      "The starter of the previous game goes second on the next game.",
    );
  });

  it("leads back to the menu", () => {
    render(<Rules />);

    expect(screen.getByRole("link", { name: "Back to menu" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
