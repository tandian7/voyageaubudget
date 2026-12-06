import { describe, expect, it } from "vitest";
import { summarizeSamples } from "./summarize";

const at = (observedAt: string, ...values: number[]) => values.map((value) => ({ value, observedAt }));
const options = { today: "2026-12-06", source: "test" };

describe("summarizeSamples", () => {
  it("takes the median of the observed prices", () => {
    const estimate = summarizeSamples(at("2026-11-20", 40, 10, 30, 20), options);
    expect(estimate?.value).toBe(25);
    expect(estimate?.currency).toBe("EUR");
    expect(estimate?.source).toBe("test");
  });

  it("rates reliability from the number and age of the observations", () => {
    const reliability = (samples: ReturnType<typeof at>) => summarizeSamples(samples, options)?.reliability;
    // bonne : au moins 5 relevés de moins de 3 mois
    expect(reliability(at("2026-11-01", 1, 2, 3, 4, 5))).toBe("bonne");
    // moyenne : 2 à 4 relevés récents, ou des relevés de 3 à 6 mois
    expect(reliability(at("2026-11-01", 1, 2, 3, 4))).toBe("moyenne");
    expect(reliability(at("2026-08-01", 1, 2, 3, 4, 5))).toBe("moyenne");
    // faible : un seul relevé, ou des relevés de plus de 6 mois
    expect(reliability(at("2026-11-01", 1))).toBe("faible");
    expect(reliability(at("2026-04-01", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10))).toBe("faible");
  });

  it("dates the estimate from the latest observation and keeps it valid six months", () => {
    const estimate = summarizeSamples([...at("2026-08-15", 10), ...at("2026-09-17", 20)], options);
    expect(estimate?.updatedAt).toBe("2026-09-17");
    expect(estimate?.validFrom).toBe("2026-09-17");
    expect(estimate?.validUntil).toBe("2027-03-17");
  });

  it("can take another percentile, interpolated and rounded to the tenth", () => {
    const samples = at("2026-11-20", 10, 20, 30, 40);
    expect(summarizeSamples(samples, { ...options, percentile: 0.25 })?.value).toBe(17.5);
    expect(summarizeSamples(samples, { ...options, percentile: 0.75 })?.value).toBe(32.5);
    expect(summarizeSamples(at("2026-11-20", 1, 2, 2), { ...options, percentile: 0.1 })?.value).toBe(1.2);
  });

  it("returns nothing without observations", () => {
    expect(summarizeSamples([], options)).toBeUndefined();
  });
});
