import { formatEuros } from "./format";
import { searchDestinations, type SearchCriteria, type SearchResult } from "./search";
import type { Destination } from "./types";

/** Budgets disposant d'une page indexable : liste fermée pour éviter les pages creuses. */
export const BUDGET_PAGE_AMOUNTS = [500, 800, 1000, 1500, 2000, 3000] as const;

export interface BudgetPageParams {
  budget: number;
  travellers: 1 | 2;
}

const SLUG_PATTERN = /^ou-partir-avec-(\d+)-euros(-pour-deux)?$/;

export function parseBudgetSlug(slug: string): BudgetPageParams | null {
  const match = SLUG_PATTERN.exec(slug);
  if (!match) return null;
  const budget = Number(match[1]);
  if (!(BUDGET_PAGE_AMOUNTS as readonly number[]).includes(budget)) return null;
  return { budget, travellers: match[2] ? 2 : 1 };
}

export function budgetPageSlug({ budget, travellers }: BudgetPageParams): string {
  return `ou-partir-avec-${budget}-euros${travellers === 2 ? "-pour-deux" : ""}`;
}

export function budgetPageSlugs(): string[] {
  return BUDGET_PAGE_AMOUNTS.flatMap((budget) => [
    budgetPageSlug({ budget, travellers: 1 }),
    budgetPageSlug({ budget, travellers: 2 }),
  ]);
}

/** Hypothèses fixes des pages « Où partir avec X € ? ». */
export const BUDGET_PAGE_TRIP = { origin: "paris", days: 7, comfort: "economique" } as const;

export interface BudgetPage {
  slug: string;
  title: string;
  h1: string;
  description: string;
  criteria: SearchCriteria;
  /** Destinations dont l'estimation tient dans le budget. */
  results: SearchResult[];
  /** Destination la moins chère si aucune ne tient dans le budget. */
  closest?: SearchResult;
}

export function buildBudgetPage(destinations: Destination[], params: BudgetPageParams): BudgetPage {
  const criteria: SearchCriteria = { ...BUDGET_PAGE_TRIP, budget: params.budget, travellers: params.travellers };
  const all = searchDestinations(destinations, criteria);
  const results = all.filter((r) => r.feasibility !== "depassement");
  const who = params.travellers === 2 ? " pour deux" : "";
  const h1 = `Où partir avec ${formatEuros(params.budget)}${who} ?`;
  const names = results.slice(0, 3).map((r) => r.destination.name).join(", ");
  return {
    slug: budgetPageSlug(params),
    title: `${h1} Destinations pour ${BUDGET_PAGE_TRIP.days} jours au départ de Paris`,
    h1,
    description: results.length
      ? `${results.length} destination${results.length > 1 ? "s" : ""} possible${results.length > 1 ? "s" : ""} pour ${BUDGET_PAGE_TRIP.days} jours avec ${formatEuros(params.budget)}${who} : ${names}. Budget détaillé vol, hébergement, repas et activités.`
      : `Aucune destination ne tient dans ${formatEuros(params.budget)}${who} pour ${BUDGET_PAGE_TRIP.days} jours : découvrez la plus proche et comment ajuster votre budget.`,
    criteria,
    results,
    closest: results.length ? undefined : all[0],
  };
}
