import { opponents } from "@/data";
import type { Metadata } from "next";
import { describe, expect, it } from "vite-plus/test";
import { metadata as home } from "./page";
import { generateMetadata, generateStaticParams } from "./play/[opponent]/page";
import { metadata as rules } from "./rules/page";
import sitemap from "./sitemap";

const paths = ["/", "/play/cpu", "/play/player", "/rules"];

async function everyPage(): Promise<Metadata[]> {
  const matches = await Promise.all(
    opponents.map((opponent) =>
      generateMetadata({ params: Promise.resolve({ opponent }) }),
    ),
  );
  return [home, ...matches, rules];
}

describe("routes", () => {
  it("builds one page per opponent", () => {
    expect(generateStaticParams()).toEqual([
      { opponent: "cpu" },
      { opponent: "player" },
    ]);
  });

  it("gives every page its own title and description", async () => {
    const pages = await everyPage();

    expect(new Set(pages.map(({ title }) => title)).size).toBe(4);
    expect(new Set(pages.map(({ description }) => description)).size).toBe(4);
  });

  it("points the canonical and the share url at the page itself", async () => {
    const pages = await everyPage();

    expect(pages.map(({ alternates }) => alternates?.canonical)).toEqual(paths);
    expect(pages.map(({ openGraph }) => openGraph?.url)).toEqual(paths);
  });

  it("lists every page in the sitemap", () => {
    expect(sitemap().map(({ url }) => new URL(url).pathname)).toEqual(paths);
  });
});
