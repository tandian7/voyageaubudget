import { describe, expect, it } from "vitest";
import { searchDestinations, type SearchCriteria } from "./search";
import { est, makeDestination } from "./__fixtures__/destination";

// Testland, départ Paris, 10 jours, 2 voyageurs, standard = 2 756 € (voir budget.test.ts)
const criteria = (overrides: Partial<SearchCriteria> = {}): SearchCriteria => ({
  budget: 3000,
  origin: "paris",
  days: 10,
  travellers: 2,
  comfort: "standard",
  ...overrides,
});

describe("searchDestinations", () => {
  it("marks a destination compatible, tight or over budget", () => {
    const [d] = [makeDestination()];
    expect(searchDestinations([d], criteria({ budget: 3100 }))[0].feasibility).toBe("compatible");
    expect(searchDestinations([d], criteria({ budget: 2800 }))[0].feasibility).toBe("serre");
    expect(searchDestinations([d], criteria({ budget: 2700 }))[0].feasibility).toBe("depassement");
    expect(searchDestinations([d], criteria({ budget: 2700 }))[0].remaining).toBe(-56);
  });

  it("ranks destinations from cheapest to most expensive", () => {
    const base = makeDestination();
    const cheap = makeDestination({
      slug: "cheapland",
      costs: { ...base.costs, flight: { ...base.costs.flight, paris: est(100) } },
    });
    const results = searchDestinations([base, cheap], criteria());
    // cheapland : vols 200 au lieu de 600 -> imprévus 211 -> 2 316 €
    expect(results.map((r) => [r.destination.slug, r.estimate.total])).toEqual([
      ["cheapland", 2316],
      ["testland", 2756],
    ]);
  });

  it("keeps only destinations matching the requested trip type", () => {
    const city = makeDestination({ slug: "city", tripTypes: ["ville", "culture"] });
    const beach = makeDestination({ slug: "beach", tripTypes: ["plage"] });
    const slugs = (c: SearchCriteria) => searchDestinations([city, beach], c).map((r) => r.destination.slug);
    expect(slugs(criteria({ tripType: "plage" }))).toEqual(["beach"]);
    expect(slugs(criteria())).toHaveLength(2);
  });

  it("flags whether the travel month is a recommended season", () => {
    const d = makeDestination({ bestMonths: [5, 6, 9] });
    expect(searchDestinations([d], criteria({ month: 6 }))[0].inSeason).toBe(true);
    expect(searchDestinations([d], criteria({ month: 1 }))[0].inSeason).toBe(false);
    expect(searchDestinations([d], criteria())[0].inSeason).toBeUndefined();
  });
});
