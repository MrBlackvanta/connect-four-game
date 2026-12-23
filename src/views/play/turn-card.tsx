import { TurnBackground } from "@/components/icons";
import type { Disc } from "@/lib";

type TurnCardProps = {
  disc: Disc;
  label: string;
};

const TURN_STYLES = {
  red: { card: "text-red", text: "text-white" },
  yellow: { card: "text-yellow", text: "text-black" },
};

export default function TurnCard({ disc, label }: TurnCardProps) {
  const { card, text } = TURN_STYLES[disc];

  return (
    <div className={`relative mx-auto w-fit ${card}`}>
      <TurnBackground />
      <div className={`absolute inset-x-0 top-11 text-center ${text}`}>
        <p className="text-turn uppercase">{label}</p>
        <p className="text-heading-l">30s</p>
      </div>
    </div>
  );
}
