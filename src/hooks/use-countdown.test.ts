import { act, renderHook } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import { useCountdown } from "./use-countdown";

function setup({ paused = false } = {}) {
  const onEnd = vi.fn();
  const hook = renderHook(
    (props: { paused: boolean }) =>
      useCountdown({ seconds: 30, onEnd, ...props }),
    { initialProps: { paused } },
  );
  return { ...hook, onEnd };
}

const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("useCountdown", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    [0, 30],
    [999, 30],
    [1000, 29],
    [1001, 29],
    [20_000, 10],
    [29_999, 1],
    [30_000, 0],
  ])("reads the right second after %i ms", async (elapsed, seconds) => {
    const { result } = setup();

    await advance(elapsed);

    expect(result.current).toBe(seconds);
  });

  it("ends once, exactly when the time is up", async () => {
    const { onEnd } = setup();

    await advance(29_999);
    expect(onEnd).not.toHaveBeenCalled();

    await advance(1);
    expect(onEnd).toHaveBeenCalledOnce();

    await advance(60_000);
    expect(onEnd).toHaveBeenCalledOnce();
  });

  it("stands still while paused and picks up where it stopped", async () => {
    const { result, rerender, onEnd } = setup();

    await advance(10_400);
    rerender({ paused: true });
    await advance(60_000);
    expect(result.current).toBe(20);

    rerender({ paused: false });
    await advance(599);
    expect(result.current).toBe(20);
    await advance(1);
    expect(result.current).toBe(19);

    await advance(18_999);
    expect(onEnd).not.toHaveBeenCalled();
    await advance(1);
    expect(onEnd).toHaveBeenCalledOnce();
  });

  it("waits when it starts paused", async () => {
    const { result, rerender } = setup({ paused: true });

    await advance(5000);
    expect(result.current).toBe(30);

    rerender({ paused: false });
    await advance(1000);
    expect(result.current).toBe(29);
  });

  it("follows the real clock when the browser holds its timers back", async () => {
    const { result, onEnd } = setup();
    await advance(1000);

    vi.setSystemTime(Date.now() + 12_400);
    await advance(1000);
    expect(result.current).toBe(16);
    await advance(600);
    expect(result.current).toBe(15);

    vi.setSystemTime(Date.now() + 60_000);
    await advance(1000);
    expect(result.current).toBe(0);
    expect(onEnd).toHaveBeenCalledOnce();
  });

  it("stops when it leaves the screen", async () => {
    const { unmount, onEnd } = setup();

    unmount();
    await advance(60_000);

    expect(onEnd).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });
});
