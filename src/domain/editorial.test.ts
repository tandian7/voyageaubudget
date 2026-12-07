import { describe, expect, it } from "vitest";
import { budgetInspiration, destinationsInSeason, recommendedStay, SEASONS } from "./editorial";
import { searchDestinations } from "./search";
import { makeDestination } from "./__fixtures__/destination";

describe("recommendedStay", () => {
  it("allonge la durée conseillée avec le temps de vol", () => {
    expect(recommendedStay(2.5)).toBe("4 à 7 jours");
    expect(recommendedStay(4)).toBe("4 à 7 jours");
    expect(recommendedStay(6)).toBe("7 à 10 jours");
    expect(recommendedStay(12)).toBe("10 à 15 jours");
  });
});

describe("destinationsInSeason", () => {
  const ds = [
    { slug: "a", bestMonths: [1, 2] },
    { slug: "b", bestMonths: [6] },
    { slug: "c", bestMonths: [12, 5] },
  ];
  it("retient les destinations à leur meilleur sur au moins deux mois de la saison", () => {
    const hiver = SEASONS.find((s) => s.key === "hiver")!;
    expect(destinationsInSeason(ds, hiver.months).map((d) => d.slug)).toEqual(["a"]);
  });
  it("se contente d'un mois quand aucune destination n'en a deux", () => {
    const ete = SEASONS.find((s) => s.key === "ete")!;
    expect(destinationsInSeason(ds, ete.months).map((d) => d.slug)).toEqual(["b"]);
  });
});

describe("budgetInspiration", () => {
  const d = makeDestination();
  const weekTotal = searchDestinations([d], { budget: 1, days: 7, origin: "paris", travellers: 1, comfort: "economique" })[0].estimate.total;
  const threeDays = searchDestinations([d], { budget: 1, days: 3, origin: "paris", travellers: 1, comfort: "economique" })[0].estimate.total;

  it("garde la durée la plus longue qui tient dans le budget", () => {
    const r = budgetInspiration([d], weekTotal);
    expect(r.criteria.days).toBe(7);
    expect(r.fitting).toHaveLength(1);
    expect(r.closest).toBeUndefined();
  });

  it("raccourcit le séjour quand une semaine dépasse le budget", () => {
    const r = budgetInspiration([d], threeDays, [7, 3]);
    expect(r.criteria.days).toBe(3);
    expect(r.fitting).toHaveLength(1);
  });

  it("propose la destination la plus proche quand rien ne tient", () => {
    const r = budgetInspiration([d], 1, [7, 3]);
    expect(r.criteria.days).toBe(3);
    expect(r.fitting).toHaveLength(0);
    expect(r.closest?.destination.slug).toBe("testland");
  });
});
