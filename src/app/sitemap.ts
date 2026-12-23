import { opponents, SITE_URL } from "@/data";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...opponents.map((opponent) => ({
      url: `${SITE_URL}/play/${opponent}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/rules`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
