import type { MetadataRoute } from "next";
import { FILMS } from "@/data/films";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: FILMS[0].published,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
