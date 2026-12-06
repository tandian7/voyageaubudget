import { describe, expect, it } from "vitest";
import { estimateTripBudget } from "./budget";
import { est, makeDestination } from "./__fixtures__/destination";

const line = (b: ReturnType<typeof estimateTripBudget>, category: string) =>
  b.lines.find((l) => l.category === category)?.amount;

describe("estimateTripBudget", () => {
  it("prices return flights per traveller from the chosen origin", () => {
    const budget = estimateTripBudget(makeDestination(), {
      origin: "lyon",
      days: 10,
      travellers: 2,
      comfort: "standard",
    });
    expect(line(budget, "transport-aerien")).toBe(700);
  });

  it("prices accommodation per night (days - 1) and per double room", () => {
    const budget = estimateTripBudget(makeDestination(), {
      origin: "paris",
      days: 10,
      travellers: 3,
      comfort: "confort",
    });
    // 9 nuits x 2 chambres x 160 €
    expect(line(budget, "hebergement")).toBe(2880);
  });

  it("breaks a 10-day standard trip for two into the ten expense categories", () => {
    const budget = estimateTripBudget(makeDestination(), {
      origin: "paris",
      days: 10,
      travellers: 2,
      comfort: "standard",
    });
    // Exemple calculé à la main :
    // vols 300x2 ; 9 nuits x 1 chambre x 80 ; repas 30x10x2 ; transport 5x10x2 ;
    // activités 10x10x2 ; 1 excursion / 4 jours -> 2 x 50 x 2 ; assurance 2 €/j/pers ;
    // divers 5 % de (repas + transport + activités) ; imprévus 10 % du reste (250,5 -> 251).
    expect(budget.lines.map((l) => [l.category, l.amount])).toEqual([
      ["transport-aerien", 600],
      ["hebergement", 720],
      ["restauration", 600],
      ["transport-local", 100],
      ["activites", 200],
      ["excursions", 200],
      ["assurance", 40],
      ["formalites", 0],
      ["divers", 45],
      ["imprevus", 251],
    ]);
    expect(budget.total).toBe(2756);
    expect(budget.perPerson).toBe(1378);
    expect(budget.perDay).toBe(276);
    expect(budget.beforeTrip).toBe(1360);
    expect(budget.duringTrip).toBe(1396);
  });

  it("trims on-site spending for an economy trip", () => {
    const budget = estimateTripBudget(makeDestination(), {
      origin: "paris",
      days: 8,
      travellers: 1,
      comfort: "economique",
    });
    // transport, activités, excursions x0,7 ; assurance 1,5 €/j
    expect(line(budget, "transport-local")).toBe(28);
    expect(line(budget, "activites")).toBe(56);
    expect(line(budget, "excursions")).toBe(70);
    expect(line(budget, "assurance")).toBe(12);
    expect(budget.total).toBe(964);
  });

  it("raises flights and on-site spending for a comfort trip", () => {
    const budget = estimateTripBudget(makeDestination(), {
      origin: "paris",
      days: 10,
      travellers: 2,
      comfort: "confort",
    });
    // vols x1,3 ; transport x1,5 ; assurance 3 €/j
    expect(line(budget, "transport-aerien")).toBe(780);
    expect(line(budget, "transport-local")).toBe(150);
    expect(line(budget, "assurance")).toBe(60);
  });

  it("reports the weakest reliability and the oldest update among the estimates used", () => {
    const base = makeDestination();
    const destination = makeDestination({
      costs: {
        ...base.costs,
        flight: { ...base.costs.flight, paris: est(300, "faible", "2026-06-15") },
        // non utilisée en confort standard : ne doit pas compter
        accommodationPerNight: { ...base.costs.accommodationPerNight, confort: est(160, "faible", "2025-01-01") },
      },
    });
    const budget = estimateTripBudget(destination, {
      origin: "paris",
      days: 7,
      travellers: 2,
      comfort: "standard",
    });
    expect(budget.reliability).toBe("faible");
    expect(budget.updatedAt).toBe("2026-06-15");

    const reliable = estimateTripBudget(makeDestination(), {
      origin: "paris",
      days: 7,
      travellers: 2,
      comfort: "standard",
    });
    expect(reliable.reliability).toBe("moyenne");
    expect(reliable.updatedAt).toBe("2026-11-01");
  });
});
