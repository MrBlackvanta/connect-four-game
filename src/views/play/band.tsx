import type { Disc } from "@/lib";

const WINNER_BANDS = [
  { disc: "red", colour: "bg-red" },
  { disc: "yellow", colour: "bg-yellow" },
] as const;

export default function Band({ winner }: { winner: Disc | null }) {
  return (
    <div className="absolute inset-0 top-3 -z-10 rounded-t-band bg-dark-purple sm:top-1">
      {WINNER_BANDS.map(({ disc, colour }) => (
        <div
          key={disc}
          data-winner={disc === winner || undefined}
          className={`absolute inset-0 rounded-t-band motion-safe:transition-opacity motion-safe:duration-300 ${colour} ${disc === winner ? "motion-safe:delay-(--landing)" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}
