import type { Destination, DestinationCosts } from "@/domain/types";

/** Coûts mis à jour automatiquement par scripts/update-data.mts. */
export type GeneratedCostFields = Pick<
  DestinationCosts,
  "accommodationPerNight" | "mealsPerDay" | "localTransportPerDay" | "activitiesPerDay" | "excursion"
>;

export interface GeneratedCostsFile {
  generatedAt: string | null;
  destinations: Record<string, Partial<GeneratedCostFields>>;
}

/** Remplace les estimations éditoriales par les coûts générés quand ils existent. */
export function withGeneratedCosts(destinations: Destination[], file: GeneratedCostsFile): Destination[] {
  return destinations.map((d) => {
    const generated = file.destinations[d.slug];
    return generated ? { ...d, costs: { ...d.costs, ...generated } } : d;
  });
}
