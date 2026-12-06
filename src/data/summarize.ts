import type { Estimate, Reliability } from "@/domain/types";

export interface Sample {
  value: number;
  observedAt: string; // ISO date
}

export interface SummarizeOptions {
  today: string;
  source: string;
  /** Centile retenu, de 0 à 1 (0,5 = médiane). */
  percentile?: number;
}

/** Durée de validité d'une estimation après son dernier relevé. */
export const VALIDITY_MONTHS = 6;

export function summarizeSamples(samples: Sample[], options: SummarizeOptions): Estimate | undefined {
  if (samples.length === 0) return undefined;
  const values = samples.map((s) => s.value).sort((a, b) => a - b);
  const updatedAt = samples.map((s) => s.observedAt).sort().at(-1)!;
  return {
    value: Math.round(percentileOf(values, options.percentile ?? 0.5) * 10) / 10,
    currency: "EUR",
    validFrom: updatedAt,
    validUntil: addMonths(updatedAt, VALIDITY_MONTHS),
    source: options.source,
    updatedAt,
    reliability: rateReliability(samples, options.today),
  };
}

/** Âge d'un relevé en mois (approximation : 30,44 jours par mois). */
function ageInMonths(observedAt: string, today: string): number {
  return (Date.parse(today) - Date.parse(observedAt)) / (30.44 * 24 * 3600 * 1000);
}

/**
 * bonne : au moins 5 relevés de moins de 3 mois ;
 * moyenne : au moins 2 relevés de moins de 6 mois ;
 * faible : sinon.
 */
function rateReliability(samples: Sample[], today: string): Reliability {
  const ages = samples.map((s) => ageInMonths(s.observedAt, today));
  if (ages.filter((a) => a < 3).length >= 5) return "bonne";
  if (ages.filter((a) => a < 6).length >= 2) return "moyenne";
  return "faible";
}

/** Centile par interpolation linéaire sur des valeurs triées. */
function percentileOf(sorted: number[], p: number): number {
  const rank = (sorted.length - 1) * p;
  const low = Math.floor(rank);
  const high = Math.ceil(rank);
  return sorted[low] + (sorted[high] - sorted[low]) * (rank - low);
}

function addMonths(isoDate: string, months: number): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}
