import { seasideTowns35kCredits } from "./seaside-towns-35k";
import { VideoCreditsData } from "./types";

export * from "./types";
export { seasideTowns35kCredits } from "./seaside-towns-35k";

const creditsRegistry: Record<string, VideoCreditsData> = {
  "seaside-towns-35k": seasideTowns35kCredits,
};

export function getCreditsBySlug(slug: string): VideoCreditsData | null {
  return creditsRegistry[slug] || null;
}

export function getAllCreditSlugs(): string[] {
  return Object.keys(creditsRegistry);
}
