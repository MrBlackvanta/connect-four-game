import { EMPTY_BOARD } from "@/lib";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vite-plus/test";
import ColumnPicker from "./column-picker";

function setup({ playable = true } = {}) {
  const onDrop = vi.fn<(column: number) => void>();
  render(
    <ColumnPicker
      ref={createRef()}
      board={EMPTY_BOARD}
      turn="red"
      playable={playable}
      onDrop={onDrop}
    />,
  );
  return { onDrop, user: userEvent.setup() };
}

const column = (number: number) =>
  screen.getByRole("button", { name: new RegExp(`^Column ${number},`) });

describe("ColumnPicker", () => {
  it("is one tab stop that starts on the middle column", async () => {
    const { user } = setup();

    await user.tab();
    expect(column(4)).toHaveFocus();

    await user.tab();
    expect(document.body).toHaveFocus();
  });

  it.each([
    ["{ArrowLeft}", 3],
    ["{ArrowRight}", 5],
    ["{Home}", 1],
    ["{End}", 7],
    ["{ArrowLeft>5/}", 1],
    ["{ArrowRight>5/}", 7],
    ["{ArrowUp}", 4],
    ["{Alt>}{ArrowLeft}{/Alt}", 4],
    ["{Control>}{Home}{/Control}", 4],
    ["{Meta>}{ArrowRight}{/Meta}", 4],
  ])("moves focus with %s", async (keys, number) => {
    const { user } = setup();

    await user.tab();
    await user.keyboard(keys);

    expect(column(number)).toHaveFocus();
  });

  it("comes back to the column it was left on", async () => {
    const { user } = setup();

    await user.tab();
    await user.keyboard("{ArrowRight}{ArrowRight}");
    await user.tab();
    await user.tab({ shift: true });

    expect(column(6)).toHaveFocus();
  });

  it("drops into the focused column from the keyboard", async () => {
    const { onDrop, user } = setup();

    await user.tab();
    await user.keyboard("{ArrowLeft}{Enter}");

    expect(onDrop).toHaveBeenCalledExactlyOnceWith(2);
    expect(column(3)).toHaveFocus();
  });

  it.each([
    ["Enter", true, false],
    ["Enter", false, true],
    ["ArrowUp", true, true],
  ])("lets %s through with repeat %s: %s", (key, repeat, allowed) => {
    setup();

    expect(fireEvent.keyDown(column(4), { key, repeat })).toBe(allowed);
  });

  it("keeps its focus but drops nothing between rounds", async () => {
    const { onDrop, user } = setup({ playable: false });

    await user.tab();
    await user.keyboard("{Enter}");

    expect(column(4)).toHaveFocus();
    expect(onDrop).not.toHaveBeenCalled();
  });
});
