import { fetchJson } from "./http";

/** PPA de la consommation des ménages (unités locales par dollar international). */
const PPP_PRIVATE_CONSUMPTION = "PA.NUS.PRVT.PP";
/** Taux de change officiel (unités locales par dollar US, moyenne annuelle). */
const EXCHANGE_RATE = "PA.NUS.FCRF";

export const WORLD_BANK_SOURCE =
  "Banque mondiale, niveau des prix à la consommation (PA.NUS.PRVT.PP / PA.NUS.FCRF) appliqué à un panier de référence France";

interface WorldBankRow {
  countryiso3code: string;
  date: string;
  value: number | null;
}

async function latestValues(indicator: string, iso3: string[]): Promise<Map<string, { value: number; year: number }>> {
  const url = `https://api.worldbank.org/v2/country/${iso3.join(";")}/indicator/${indicator}?format=json&mrnev=1&per_page=500`;
  const [, rows] = await fetchJson<[unknown, WorldBankRow[] | null]>(url);
  const result = new Map<string, { value: number; year: number }>();
  for (const row of rows ?? []) {
    if (row.value !== null) result.set(row.countryiso3code, { value: row.value, year: Number(row.date) });
  }
  return result;
}

export interface PriceLevel {
  /** Niveau des prix du pays rapporté à celui de la France (France = 1). */
  ratio: number;
  /** Année la plus ancienne des deux indicateurs utilisés. */
  year: number;
}

/** Niveau des prix à la consommation de chaque pays, relatif à la France. */
export async function fetchPriceLevelsVsFrance(iso3: string[]): Promise<Map<string, PriceLevel>> {
  const countries = [...new Set(["FRA", ...iso3])];
  const [ppp, fx] = await Promise.all([latestValues(PPP_PRIVATE_CONSUMPTION, countries), latestValues(EXCHANGE_RATE, countries)]);
  const level = (code: string) => {
    const p = ppp.get(code);
    const x = fx.get(code);
    return p && x ? { value: p.value / x.value, year: Math.min(p.year, x.year) } : undefined;
  };
  const france = level("FRA");
  if (!france) throw new Error("Banque mondiale : niveau des prix de la France indisponible");
  const result = new Map<string, PriceLevel>();
  for (const code of iso3) {
    const country = level(code);
    if (country) result.set(code, { ratio: country.value / france.value, year: Math.min(country.year, france.year) });
  }
  return result;
}
