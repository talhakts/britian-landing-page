import type { MetadataRoute } from "next";
import { FILMS } from "@/data/films";
import { SITE_URL } from "@/lib/site";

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
