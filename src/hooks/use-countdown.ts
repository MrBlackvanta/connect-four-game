import { useEffect, useEffectEvent, useRef, useState } from "react";

const SECOND = 1000;

type CountdownOptions = {
  seconds: number;
  paused: boolean;
  onEnd: () => void;
};

export function useCountdown({ seconds, paused, onEnd }: CountdownOptions) {
  const [secondsLeft, setSecondsLeft] = useState(seconds);
  const timeLeft = useRef(seconds * SECOND);
  const end = useEffectEvent(onEnd);

  useEffect(() => {
    if (paused) return;

    const deadline = Date.now() + timeLeft.current;
    let timer = setTimeout(tick, timeLeft.current % SECOND);

    function tick() {
      const left = Math.max(deadline - Date.now(), 0);
      setSecondsLeft(Math.ceil(left / SECOND));

      if (left > 0) timer = setTimeout(tick, left % SECOND || SECOND);
      else end();
    }

    return () => {
      clearTimeout(timer);
      timeLeft.current = deadline - Date.now();
    };
  }, [paused]);

  return secondsLeft;
}
