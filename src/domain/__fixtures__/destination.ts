import type { Destination, Estimate, Reliability } from "../types";

export function est(value: number, reliability: Reliability = "moyenne", updatedAt = "2026-11-01"): Estimate {
  return {
    value,
    currency: "EUR",
    validFrom: "2026-01-01",
    validUntil: "2027-12-31",
    source: "test",
    updatedAt,
    reliability,
  };
}

/** Destination fictive aux valeurs rondes pour des exemples calculables à la main. */
export function makeDestination(overrides: Partial<Destination> = {}): Destination {
  return {
    slug: "testland",
    name: "Testland",
    country: "Testland",
    region: "Europe",
    summary: "",
    tripTypes: ["ville"],
    localCurrency: "EUR",
    flightDurationHours: 2,
    entryRequirements: "",
    climate: "",
    bestMonths: [5, 6, 9],
    highlights: [],
    tips: [],
    similar: [],
    costs: {
      flight: { paris: est(300), lyon: est(350), marseille: est(320) },
      accommodationPerNight: { economique: est(40), standard: est(80), confort: est(160) },
      mealsPerDay: { economique: est(15), standard: est(30), confort: est(60) },
      localTransportPerDay: est(5),
      activitiesPerDay: est(10),
      excursion: est(50),
      formalities: est(0),
    },
    ...overrides,
  };
}
