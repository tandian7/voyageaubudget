import type { Destination } from "@/domain/types";
import { DESTINATIONS } from "./destinations";
import generated from "./generated/costs.json";
import { withGeneratedCosts, type GeneratedCostsFile } from "./generated-costs";

/**
 * Accès aux destinations. L'implémentation en mémoire pourra être remplacée
 * par une implémentation Prisma/PostgreSQL sans toucher au moteur de calcul.
 */
export interface DestinationRepository {
  list(): Promise<Destination[]>;
  getBySlug(slug: string): Promise<Destination | undefined>;
}

export function createInMemoryRepository(destinations: Destination[]): DestinationRepository {
  return {
    async list() {
      return destinations;
    },
    async getBySlug(slug) {
      return destinations.find((d) => d.slug === slug);
    },
  };
}

export const destinationRepository: DestinationRepository = createInMemoryRepository(
  withGeneratedCosts(DESTINATIONS, generated as GeneratedCostsFile),
);
