import { TurnBackground } from "@/components/icons";
import { useCountdown } from "@/hooks";
import type { Disc } from "@/lib";

type TurnCardProps = {
  disc: Disc;
  label: string;
  paused: boolean;
  onTimeOut: () => void;
};

const TURN_SECONDS = 30;
const WARNINGS = [5, 10];

const TURN_STYLES = {
  red: { card: "text-red", text: "text-white" },
  yellow: { card: "text-yellow", text: "text-black" },
};

export default function TurnCard({
  disc,
  label,
  paused,
  onTimeOut,
}: TurnCardProps) {
  const secondsLeft = useCountdown({
    seconds: TURN_SECONDS,
    paused,
    onEnd: onTimeOut,
  });
  const warning = WARNINGS.find((mark) => secondsLeft <= mark);
  const { card, text } = TURN_STYLES[disc];

  return (
    <div className={`relative mx-auto w-fit forced-color-adjust-none ${card}`}>
      <TurnBackground />
      <div className={`absolute inset-x-0 top-11 text-center ${text}`}>
        <p className="text-turn uppercase">{label}</p>
        <p role="timer" className="text-heading-l tabular-nums">
          {secondsLeft}s
        </p>
      </div>
      <p aria-live="polite" className="sr-only">
        {warning && `${warning} seconds left.`}
      </p>
    </div>
  );
}
