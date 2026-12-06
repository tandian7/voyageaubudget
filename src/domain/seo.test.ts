import { describe, expect, it } from "vitest";
import { budgetPageSlugs, buildBudgetPage, parseBudgetSlug } from "./seo";
import { makeDestination } from "./__fixtures__/destination";

describe("parseBudgetSlug", () => {
  it("reads the budget and travellers of a budget page", () => {
    expect(parseBudgetSlug("ou-partir-avec-1000-euros")).toEqual({ budget: 1000, travellers: 1 });
    expect(parseBudgetSlug("ou-partir-avec-1500-euros-pour-deux")).toEqual({ budget: 1500, travellers: 2 });
  });

  it("rejects malformed slugs and budgets without a page", () => {
    expect(parseBudgetSlug("ou-partir-avec-euros")).toBeNull();
    expect(parseBudgetSlug("ou-partir-avec-1234-euros")).toBeNull();
    expect(parseBudgetSlug("ou-partir-avec-1000-euros-pour-trois")).toBeNull();
    expect(parseBudgetSlug("japon")).toBeNull();
  });
});

describe("budgetPageSlugs", () => {
  it("lists a solo and a two-person page for each budget", () => {
    const slugs = budgetPageSlugs();
    expect(slugs).toHaveLength(12);
    expect(slugs.slice(0, 2)).toEqual(["ou-partir-avec-500-euros", "ou-partir-avec-500-euros-pour-deux"]);
    expect(slugs.every((s) => parseBudgetSlug(s) !== null)).toBe(true);
  });
});

describe("buildBudgetPage", () => {
  // Testland, départ Paris, 7 jours, 1 voyageur, économique = 851 € ; 2 voyageurs = 1 437 €
  const testland = makeDestination();

  it("titles the page with the budget and lists the destinations that fit", () => {
    const page = buildBudgetPage([testland], { budget: 1000, travellers: 1 });
    expect(page.title).toBe("Où partir avec 1\u00a0000\u00a0€ ? Destinations pour 7 jours au départ de Paris");
    expect(page.results.map((r) => [r.destination.slug, r.estimate.total])).toEqual([["testland", 851]]);
    expect(page.closest).toBeUndefined();
  });

  it("says 'pour deux' for two travellers", () => {
    const page = buildBudgetPage([testland], { budget: 2000, travellers: 2 });
    expect(page.title).toBe("Où partir avec 2\u00a0000\u00a0€ pour deux ? Destinations pour 7 jours au départ de Paris");
    expect(page.results[0].estimate.total).toBe(1437);
  });

  it("suggests the closest destination when nothing fits the budget", () => {
    const page = buildBudgetPage([testland], { budget: 800, travellers: 1 });
    expect(page.results).toEqual([]);
    expect(page.closest?.destination.slug).toBe("testland");
  });
});
