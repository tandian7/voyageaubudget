import { estimateTripBudget } from "./budget";
import type { BudgetEstimate, Destination, Feasibility, TripParams, TripType } from "./types";

export interface SearchCriteria extends TripParams {
  budget: number;
  tripType?: TripType;
  /** Mois de départ, 1 = janvier. */
  month?: number;
}

export interface SearchResult {
  destination: Destination;
  estimate: BudgetEstimate;
  feasibility: Feasibility;
  /** Budget restant (négatif en cas de dépassement). */
  remaining: number;
  /** Renseigné uniquement si un mois de départ est choisi. */
  inSeason?: boolean;
}

/** En dessous de 90 % du budget, la destination est jugée confortablement compatible. */
export const TIGHT_THRESHOLD = 0.9;

export function searchDestinations(destinations: Destination[], criteria: SearchCriteria): SearchResult[] {
  const { tripType, month } = criteria;
  return destinations
    .filter((d) => !tripType || d.tripTypes.includes(tripType))
    .map((destination) => {
      const estimate = estimateTripBudget(destination, criteria);
      return {
        destination,
        estimate,
        feasibility: feasibilityOf(estimate.total, criteria.budget),
        remaining: criteria.budget - estimate.total,
        inSeason: month === undefined ? undefined : destination.bestMonths.includes(month),
      };
    })
    .sort((a, b) => a.estimate.total - b.estimate.total);
}

function feasibilityOf(total: number, budget: number): Feasibility {
  if (total <= budget * TIGHT_THRESHOLD) return "compatible";
  if (total <= budget) return "serre";
  return "depassement";
}
