import type { SearchCriteria } from "@/domain/search";
import type { Comfort, Origin, TripParams, TripType } from "@/domain/types";

/** Bornes des champs de recherche, partagées par les formulaires et la lecture d'URL. */
export const LIMITS = {
  budget: { min: 100, max: 50000 },
  days: { min: 2, max: 30 },
  travellers: { min: 1, max: 8 },
} as const;

/** Voyage de référence des fiches et de la liste des destinations. */
export const REFERENCE_TRIP: TripParams = { origin: "paris", days: 7, travellers: 1, comfort: "standard" };

export const ORIGINS: Record<Origin, string> = { paris: "Paris", lyon: "Lyon", marseille: "Marseille" };
export const COMFORTS: Record<Comfort, string> = { economique: "Économique", standard: "Standard", confort: "Confort" };
export const TRIP_TYPES: Record<TripType, string> = {
  culture: "Culture",
  plage: "Plage",
  nature: "Nature",
  ville: "Ville",
  aventure: "Aventure",
};
export const MONTHS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

export const DEFAULT_CRITERIA: SearchCriteria = {
  budget: 1500,
  origin: "paris",
  days: 7,
  travellers: 2,
  comfort: "economique",
};

type RawQuery = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function intIn(value: string | undefined, min: number, max: number, fallback: number): number {
  const n = Number.parseInt(value ?? "", 10);
  if (Number.isNaN(n)) return fallback;
  return Math.min(Math.max(n, min), max);
}

function oneOf<T extends string>(value: string | undefined, allowed: Record<T, string>): T | undefined {
  return value && Object.hasOwn(allowed, value) ? (value as T) : undefined;
}

/** Lit et borne les paramètres d'URL d'une recherche (valeurs par défaut si absents ou invalides). */
export function parseTripQuery(query: RawQuery): SearchCriteria {
  const month = intIn(first(query.mois), 0, 12, 0);
  return {
    budget: intIn(first(query.budget), LIMITS.budget.min, LIMITS.budget.max, DEFAULT_CRITERIA.budget),
    origin: oneOf(first(query.depart), ORIGINS) ?? DEFAULT_CRITERIA.origin,
    days: intIn(first(query.jours), LIMITS.days.min, LIMITS.days.max, DEFAULT_CRITERIA.days),
    travellers: intIn(first(query.voyageurs), LIMITS.travellers.min, LIMITS.travellers.max, DEFAULT_CRITERIA.travellers),
    comfort: oneOf(first(query.confort), COMFORTS) ?? DEFAULT_CRITERIA.comfort,
    tripType: oneOf(first(query.type), TRIP_TYPES),
    month: month || undefined,
  };
}

export function toTripQuery(c: SearchCriteria): string {
  const params = new URLSearchParams({
    budget: String(c.budget),
    depart: c.origin,
    jours: String(c.days),
    voyageurs: String(c.travellers),
    confort: c.comfort,
  });
  if (c.tripType) params.set("type", c.tripType);
  if (c.month) params.set("mois", String(c.month));
  return params.toString();
}
