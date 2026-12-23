import { type Opponent, opponents, SITE_NAME } from "@/data";
import { pageMetadata } from "@/lib";
import { GameScreen } from "@/views/play";
import type { Metadata } from "next";

export const dynamicParams = false;

type PlayPageProps = { params: Promise<{ opponent: Opponent }> };

const matches: Record<Opponent, { heading: string; description: string }> = {
  cpu: {
    heading: "Play the computer",
    description:
      "One player against a computer that blocks your lines and builds its own. You have 30 seconds a turn, and the score carries over between rounds.",
  },
  player: {
    heading: "Play a friend",
    description:
      "Two players on the same screen, taking turns to drop a disc. You each have 30 seconds a turn, and the score carries over between rounds.",
  },
};

export function generateStaticParams() {
  return opponents.map((opponent) => ({ opponent }));
}

export async function generateMetadata({
  params,
}: PlayPageProps): Promise<Metadata> {
  const { opponent } = await params;
  const { heading, description } = matches[opponent];

  return pageMetadata({
    title: `${heading} | ${SITE_NAME}`,
    description,
    path: `/play/${opponent}`,
  });
}

export default async function PlayPage({ params }: PlayPageProps) {
  const { opponent } = await params;

  return (
    <main className="flex grow flex-col">
      <h1 className="sr-only">{matches[opponent].heading}</h1>
      <GameScreen opponent={opponent} />
    </main>
  );
}
