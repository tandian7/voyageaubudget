/**
 * Met à jour src/data/generated/costs.json à partir des sources automatiques :
 * Banque mondiale (niveau des prix), BCE (taux de change), Inside Airbnb (hébergement).
 * Une source en panne n'efface rien : la dernière valeur connue est conservée.
 *
 * Usage : npm run data:update
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Comfort, Estimate } from "../src/domain/types";
import type { GeneratedCostFields, GeneratedCostsFile } from "../src/data/generated-costs";
import { summarizeSamples, type Sample } from "../src/data/summarize";
import { DESTINATION_SOURCES, FRANCE_BASKET } from "../src/data/sources/config";
import { fetchEuroRates } from "../src/data/sources/exchange-rates";
import {
  fetchInsideAirbnbIndex,
  fetchNightlyPrices,
  INSIDE_AIRBNB_SOURCE,
  latestListingsUrl,
  type NightlyPrices,
} from "../src/data/sources/inside-airbnb";
import { fetchPriceLevelsVsFrance, WORLD_BANK_SOURCE, type PriceLevel } from "../src/data/sources/worldbank";

const OUTPUT = resolve(import.meta.dirname, "../src/data/generated/costs.json");
const today = new Date().toISOString().slice(0, 10);
const COMFORTS: Comfort[] = ["economique", "standard", "confort"];
/**
 * Chambre double selon le confort : économique = chambre privée ou d'hôtel (médiane) ;
 * standard = logement entier parmi les moins chers (centile 25, studios) ;
 * confort = logement entier (médiane).
 */
const AIRBNB_TIERS: Record<Comfort, { kind: keyof NightlyPrices; percentile: number; label: string }> = {
  economique: { kind: "room", percentile: 0.5, label: "chambres privées actives" },
  standard: { kind: "entireHome", percentile: 0.25, label: "logements entiers actifs" },
  confort: { kind: "entireHome", percentile: 0.5, label: "logements entiers actifs" },
};

const previous = JSON.parse(readFileSync(OUTPUT, "utf8")) as GeneratedCostsFile;
const next: GeneratedCostsFile = { generatedAt: today, destinations: structuredClone(previous.destinations) };
const report: string[] = [];
let successes = 0;

function summarize(samples: Sample[], source: string, percentile?: number): Estimate {
  const estimate = summarizeSamples(samples, { today, source, percentile });
  if (!estimate) throw new Error(`aucune donnée (${source})`);
  return estimate;
}

/** Coût du panier France converti avec le niveau des prix du pays (un seul relevé : l'indicateur annuel). */
function fromPriceLevel(franceValue: number, level: PriceLevel): Estimate {
  return summarize([{ value: franceValue * level.ratio, observedAt: `${level.year}-07-01` }], WORLD_BANK_SOURCE);
}

function tiersFromPriceLevel(basket: Record<Comfort, number>, level: PriceLevel): Record<Comfort, Estimate> {
  return Object.fromEntries(COMFORTS.map((c) => [c, fromPriceLevel(basket[c], level)])) as Record<Comfort, Estimate>;
}

function update(slug: string, fields: Partial<GeneratedCostFields>) {
  next.destinations[slug] = { ...next.destinations[slug], ...fields };
}

// 1. Repas, transport local, activités, excursions (+ hébergement hors Inside Airbnb) : Banque mondiale.
let priceLevels = new Map<string, PriceLevel>();
try {
  priceLevels = await fetchPriceLevelsVsFrance(Object.values(DESTINATION_SOURCES).map((s) => s.iso3));
  for (const [slug, config] of Object.entries(DESTINATION_SOURCES)) {
    const level = priceLevels.get(config.iso3);
    if (!level) {
      report.push(`⚠ ${slug} : niveau des prix indisponible, valeurs précédentes conservées`);
      continue;
    }
    update(slug, {
      mealsPerDay: tiersFromPriceLevel(FRANCE_BASKET.mealsPerDay, level),
      localTransportPerDay: fromPriceLevel(FRANCE_BASKET.localTransportPerDay, level),
      activitiesPerDay: fromPriceLevel(FRANCE_BASKET.activitiesPerDay, level),
      excursion: fromPriceLevel(FRANCE_BASKET.excursion, level),
      ...(config.insideAirbnb ? {} : { accommodationPerNight: tiersFromPriceLevel(FRANCE_BASKET.accommodationPerNight, level) }),
    });
    report.push(`✓ ${slug} : niveau des prix ${level.ratio.toFixed(2)} × France (${level.year})`);
    successes++;
  }
} catch (error) {
  report.push(`⚠ Banque mondiale indisponible, valeurs précédentes conservées : ${String(error)}`);
}

// 2. Hébergement : Inside Airbnb (centiles 25 / 50 / 75 des annonces actives).
try {
  const [{ rates }, indexHtml] = await Promise.all([fetchEuroRates(), fetchInsideAirbnbIndex()]);
  for (const [slug, config] of Object.entries(DESTINATION_SOURCES)) {
    const city = config.insideAirbnb;
    if (!city) continue;
    try {
      const latest = latestListingsUrl(indexHtml, city.country, city.city);
      if (!latest) throw new Error("fichier introuvable sur la page de téléchargement");
      const rate = rates[city.currency];
      if (!rate) throw new Error(`taux de change ${city.currency} indisponible`);
      const prices = await fetchNightlyPrices(latest.url, latest.date, rate);
      const tiers = Object.fromEntries(
        COMFORTS.map((c) => {
          const { kind, percentile, label } = AIRBNB_TIERS[c];
          const source = `${INSIDE_AIRBNB_SOURCE} — ${city.label}, ${prices[kind].length} ${label}`;
          return [c, summarize(prices[kind], source, percentile)];
        }),
      ) as Record<Comfort, Estimate>;
      update(slug, { accommodationPerNight: tiers });
      report.push(
        `✓ ${slug} : ${prices.room.length} chambres + ${prices.entireHome.length} logements ${city.label} (${latest.date}) → ${COMFORTS.map((c) => Math.round(tiers[c].value)).join(" / ")} €`,
      );
      successes++;
    } catch (error) {
      const hasPrevious = previous.destinations[slug]?.accommodationPerNight;
      const level = priceLevels.get(config.iso3);
      if (!hasPrevious && level) update(slug, { accommodationPerNight: tiersFromPriceLevel(FRANCE_BASKET.accommodationPerNight, level) });
      report.push(`⚠ ${slug} : Inside Airbnb en échec (${String(error)}), ${hasPrevious ? "valeur précédente conservée" : "repli sur le niveau des prix"}`);
    }
  }
} catch (error) {
  report.push(`⚠ Inside Airbnb ou taux de change indisponibles, valeurs précédentes conservées : ${String(error)}`);
}

console.log(report.join("\n"));
if (successes === 0) {
  console.error("Aucune source n'a répondu : fichier inchangé.");
  process.exit(1);
}
writeFileSync(OUTPUT, `${JSON.stringify(next, null, 2)}\n`);
console.log(`\n${OUTPUT} mis à jour (${today}).`);
