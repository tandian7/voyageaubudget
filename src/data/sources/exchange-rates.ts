import { fetchJson } from "./http";

/** Taux de référence de la BCE via l'API Frankfurter : unités de devise pour 1 €. */
export async function fetchEuroRates(): Promise<{ date: string; rates: Record<string, number> }> {
  const data = await fetchJson<{ date: string; rates: Record<string, number> }>("https://api.frankfurter.dev/v1/latest?base=EUR");
  return { date: data.date, rates: { ...data.rates, EUR: 1 } };
}
