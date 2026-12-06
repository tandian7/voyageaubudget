import { parse } from "csv-parse/sync";
import type { Sample } from "../summarize";
import { fetchText } from "./http";

export const INSIDE_AIRBNB_SOURCE = "Inside Airbnb (insideairbnb.com), licence CC BY 4.0";

const INDEX_URL = "https://insideairbnb.com/get-the-data/";
const ROOM_KIND: Record<string, keyof NightlyPrices> = {
  "Private room": "room",
  "Hotel room": "room",
  "Entire home/apt": "entireHome",
};

export interface NightlyPrices {
  /** Chambres privées et chambres d'hôtel. */
  room: Sample[];
  /** Logements entiers. */
  entireHome: Sample[];
}
/** Au-delà, l'annonce vise la location longue durée plutôt que le séjour touristique. */
const MAX_MINIMUM_NIGHTS = 7;

export async function fetchInsideAirbnbIndex(): Promise<string> {
  return fetchText(INDEX_URL);
}

/** Dernier fichier « listings.csv » publié pour une ville, d'après la page de téléchargement. */
export function latestListingsUrl(indexHtml: string, country: string, city: string): { url: string; date: string } | undefined {
  const pattern = new RegExp(
    `https://data\\.insideairbnb\\.com/${country}/[^/"]+/${city}/(\\d{4}-\\d{2}-\\d{2})/visualisations/listings\\.csv`,
    "g",
  );
  const matches = [...indexHtml.matchAll(pattern)].map((m) => ({ url: m[0], date: m[1] }));
  return matches.sort((a, b) => a.date.localeCompare(b.date)).at(-1);
}

/**
 * Prix par nuit des annonces actives (au moins un avis sur 12 mois), convertis en euros,
 * séparés entre chambres et logements entiers.
 * Chaque annonce devient un relevé daté du jour de collecte d'Inside Airbnb.
 */
export async function fetchNightlyPrices(url: string, date: string, eurRate: number): Promise<NightlyPrices> {
  const rows = parse(await fetchText(url), { columns: true, skip_empty_lines: true }) as Record<string, string>[];
  const samples: NightlyPrices = { room: [], entireHome: [] };
  for (const row of rows) {
    const price = Number(row.price);
    if (!(price > 0)) continue;
    const kind = ROOM_KIND[row.room_type];
    if (!kind) continue;
    if (Number(row.minimum_nights) > MAX_MINIMUM_NIGHTS) continue;
    if (!(Number(row.number_of_reviews_ltm) >= 1)) continue;
    samples[kind].push({ value: price / eurRate, observedAt: date });
  }
  return samples;
}
