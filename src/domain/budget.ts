import type { BudgetEstimate, Comfort, Destination, Estimate, ExpenseLine, Reliability, TripParams } from "./types";

/** Hypothèses de calcul explicites (affichées sur le site). */
export const ASSUMPTIONS = {
  daysPerExcursion: 4,
  insurancePerPersonPerDay: { economique: 1.5, standard: 2, confort: 3 } as Record<Comfort, number>,
  /** Multiplicateur appliqué aux vols selon le confort (horaires, bagages, flexibilité). */
  flightMultiplier: { economique: 1, standard: 1, confort: 1.3 } as Record<Comfort, number>,
  /** Multiplicateur appliqué au transport local, aux activités et aux excursions. */
  onSiteMultiplier: { economique: 0.7, standard: 1, confort: 1.5 } as Record<Comfort, number>,
  miscRateOfDailySpend: 0.05,
  contingencyRate: 0.1,
};

export function estimateTripBudget(destination: Destination, params: TripParams): BudgetEstimate {
  const { costs } = destination;
  const { days, travellers, comfort, origin } = params;
  const nights = Math.max(days - 1, 1);
  const rooms = Math.ceil(travellers / 2);
  const personDays = days * travellers;
  const excursions = Math.floor(days / ASSUMPTIONS.daysPerExcursion);
  const onSite = ASSUMPTIONS.onSiteMultiplier[comfort];

  const meals = Math.round(costs.mealsPerDay[comfort].value * personDays);
  const localTransport = Math.round(costs.localTransportPerDay.value * personDays * onSite);
  const activities = Math.round(costs.activitiesPerDay.value * personDays * onSite);

  const used: Estimate[] = [
    costs.flight[origin],
    costs.accommodationPerNight[comfort],
    costs.mealsPerDay[comfort],
    costs.localTransportPerDay,
    costs.activitiesPerDay,
    costs.excursion,
    costs.formalities,
  ];

  const lines: ExpenseLine[] = [
    { category: "transport-aerien", label: "Transport aérien", phase: "avant",
      amount: Math.round(costs.flight[origin].value * travellers * ASSUMPTIONS.flightMultiplier[comfort]) },
    { category: "hebergement", label: "Hébergement", phase: "avant",
      amount: Math.round(costs.accommodationPerNight[comfort].value * nights * rooms) },
    { category: "restauration", label: "Restauration", phase: "pendant", amount: meals },
    { category: "transport-local", label: "Transport local", phase: "pendant", amount: localTransport },
    { category: "activites", label: "Activités touristiques", phase: "pendant", amount: activities },
    { category: "excursions", label: "Visites et excursions", phase: "pendant",
      amount: Math.round(costs.excursion.value * excursions * travellers * onSite) },
    { category: "assurance", label: "Assurance voyage", phase: "avant",
      amount: Math.round(ASSUMPTIONS.insurancePerPersonPerDay[comfort] * personDays) },
    { category: "formalites", label: "Formalités administratives", phase: "avant",
      amount: Math.round(costs.formalities.value * travellers) },
    { category: "divers", label: "Dépenses diverses", phase: "pendant",
      amount: Math.round((meals + localTransport + activities) * ASSUMPTIONS.miscRateOfDailySpend) },
  ];
  const subtotal = sum(lines);
  lines.push({ category: "imprevus", label: "Marge pour imprévus", phase: "pendant",
    amount: Math.round(subtotal * ASSUMPTIONS.contingencyRate) });

  const total = sum(lines);
  const beforeTrip = sum(lines.filter((l) => l.phase === "avant"));
  return {
    lines,
    total,
    perPerson: Math.round(total / travellers),
    perDay: Math.round(total / days),
    beforeTrip,
    duringTrip: total - beforeTrip,
    reliability: weakestReliability(used),
    updatedAt: used.map((e) => e.updatedAt).sort()[0],
  };
}

function sum(lines: ExpenseLine[]): number {
  return lines.reduce((s, l) => s + l.amount, 0);
}

const RELIABILITY_ORDER: Reliability[] = ["faible", "moyenne", "bonne"];

function weakestReliability(estimates: Estimate[]): Reliability {
  return RELIABILITY_ORDER[Math.min(...estimates.map((e) => RELIABILITY_ORDER.indexOf(e.reliability)))];
}
