import { norfolkHatchCredits } from "./norfolk-hatch-45k";
import { oldBritishChurchesCredits } from "./old-british-churches-25k";
import { crashingTowns2026Credits } from "./uk-crashing-towns-2026";
import { oldRailwayStationsCredits } from "./uk-old-railway-stations";
import { ukTownsUnder60kCredits } from "./uk-towns-under-60k-no-auctions";
import { seasideTowns35kCredits } from "./seaside-towns-35k";
import { VideoCreditsData } from "./types";

export * from "./types";
export { seasideTowns35kCredits } from "./seaside-towns-35k";

/** Slugs appear in YouTube descriptions, so never rename one that is live. */
const creditsRegistry: Record<string, VideoCreditsData> = {
  "norfolk-hatch-45k": norfolkHatchCredits,
  "old-british-churches-25k": oldBritishChurchesCredits,
  "uk-crashing-towns-2026": crashingTowns2026Credits,
  "uk-old-railway-stations": oldRailwayStationsCredits,
  "uk-towns-under-60k-no-auctions": ukTownsUnder60kCredits,
  "seaside-towns-35k": seasideTowns35kCredits,
};

export function getCreditsBySlug(slug: string): VideoCreditsData | null {
  return creditsRegistry[slug] || null;
}

export function getAllCreditSlugs(): string[] {
  return Object.keys(creditsRegistry);
}

/** Everyone credited so far, A to Z, without archives and catalogue boilerplate. */
export function getPhotographers(): string[] {
  const names = Object.values(creditsRegistry)
    .flatMap((film) => film.credits.map((credit) => credit.photographer.replace(/ from .*$/, "").trim()))
    .filter((name) => name.length < 30 && !/unknown|agency|archive|guardian|japanexperterna|photograph by/i.test(name));
  const byName = new Map<string, string>();
  for (const name of names) if (!byName.has(name.toLowerCase())) byName.set(name.toLowerCase(), name);
  return [...byName.values()].sort((a, b) => a.localeCompare(b, "en-GB", { sensitivity: "base" }));
}
