import {
  CpuIcon,
  PlayerOneIcon,
  PlayerTwoIcon,
  YouIcon,
} from "@/components/icons";
import { players, type Opponent } from "@/data";
import type { Disc } from "@/lib";

type ScoreboardProps = {
  opponent: Opponent;
  scores: Record<Disc, number>;
};

const FACES = {
  cpu: { red: YouIcon, yellow: CpuIcon },
  player: { red: PlayerOneIcon, yellow: PlayerTwoIcon },
};

const SIDES = [
  {
    disc: "red",
    card: "grid-cols-[minmax(2rem,1fr)_auto_1fr] sm:flex-row sm:pr-5 sm:pl-11",
    face: "left-0 -translate-x-1/2",
  },
  {
    disc: "yellow",
    card: "grid-cols-[1fr_auto_minmax(2rem,1fr)] sm:flex-row-reverse sm:pr-11 sm:pl-5",
    face: "right-0 translate-x-1/2",
  },
] as const;

export default function Scoreboard({ opponent, scores }: ScoreboardProps) {
  return (
    <dl className="grid w-full max-w-158 grid-cols-2 gap-5 px-4 sm:gap-10 sm:px-6 lg:-mx-41 lg:mb-8 lg:flex lg:w-auto lg:max-w-none lg:justify-between lg:self-center lg:px-0 xl:-mx-50">
      {SIDES.map(({ disc, card, face }) => {
        const Face = FACES[opponent][disc];
        return (
          <div
            key={disc}
            className={`relative grid h-20 content-center v-card bg-white text-center text-black *:col-start-2 sm:flex sm:h-25 sm:items-center sm:justify-between lg:block lg:h-40 lg:w-35 lg:content-start lg:px-0 lg:pt-11 ${card}`}
          >
            <dt className="text-heading-xs uppercase sm:text-heading-s">
              <Face
                className={`absolute top-1/2 -translate-y-1/2 lg:inset-x-0 lg:-top-7 lg:mx-auto lg:translate-0 ${face}`}
              />
              {players[opponent][disc].name}
            </dt>
            <dd
              style={{ "--score": scores[disc] } as React.CSSProperties}
              className="text-score v-score sm:text-heading-l"
            >
              <span className="sr-only">{scores[disc]}</span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
