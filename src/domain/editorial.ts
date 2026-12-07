import { searchDestinations, type SearchCriteria, type SearchResult } from "./search";
import type { Destination } from "./types";

/**
 * Durée de séjour conseillée, déduite du temps de vol depuis Paris : plus le
 * trajet est long, plus il faut de jours sur place pour amortir le billet et le
 * décalage horaire. Règle éditoriale simple, affichée comme un repère.
 */
export function recommendedStay(flightDurationHours: number): string {
  if (flightDurationHours <= 4) return "4 à 7 jours";
  if (flightDurationHours <= 8) return "7 à 10 jours";
  return "10 à 15 jours";
}

export const SEASONS = [
  { key: "printemps", label: "Printemps", months: [3, 4, 5] },
  { key: "ete", label: "Été", months: [6, 7, 8] },
  { key: "automne", label: "Automne", months: [9, 10, 11] },
  { key: "hiver", label: "Hiver", months: [12, 1, 2] },
] as const;

/**
 * Destinations à leur meilleur pendant la saison : au moins deux de ses trois mois
 * figurent parmi leurs meilleurs mois. Si aucune ne remplit cette condition, on se
 * contente d'un mois sur trois, pour ne jamais laisser une saison vide.
 */
export function destinationsInSeason<T extends Pick<Destination, "bestMonths">>(destinations: T[], months: readonly number[]): T[] {
  const overlap = (d: T) => d.bestMonths.filter((m) => months.includes(m)).length;
  const strong = destinations.filter((d) => overlap(d) >= 2);
  return strong.length ? strong : destinations.filter((d) => overlap(d) >= 1);
}

export interface BudgetInspiration {
  budget: number;
  criteria: SearchCriteria;
  /** Destinations qui tiennent dans le budget, de la moins chère à la plus chère. */
  fitting: SearchResult[];
  /** Destination la moins chère quand aucune ne tient dans le budget. */
  closest?: SearchResult;
}

/**
 * Idée de voyage pour un budget donné (solo, confort économique, départ de Paris) :
 * retient la durée la plus longue, parmi celles proposées, pour laquelle au moins
 * une destination tient dans le budget ; à défaut, la plus courte avec la destination la plus proche.
 */
export function budgetInspiration(destinations: Destination[], budget: number, durations: readonly number[] = [7, 5, 4, 3]): BudgetInspiration {
  const sorted = [...durations].sort((a, b) => b - a);
  let last: BudgetInspiration | undefined;
  for (const days of sorted) {
    const criteria: SearchCriteria = { budget, days, origin: "paris", travellers: 1, comfort: "economique" };
    const all = searchDestinations(destinations, criteria);
    const fitting = all.filter((r) => r.feasibility !== "depassement");
    last = { budget, criteria, fitting, closest: fitting.length ? undefined : all[0] };
    if (fitting.length) return last;
  }
  if (!last) throw new Error("budgetInspiration : au moins une durée est requise");
  return last;
}
