import Link from "next/link";
import { destinationsInSeason, SEASONS } from "@/domain/editorial";
import type { Destination } from "@/domain/types";
import { DEFAULT_CRITERIA, MONTHS, toTripQuery } from "@/lib/trip-query";
import { ArrowIcon } from "./brand/Icons";

const SEASON_ACCENT = {
  printemps: "bg-sage",
  ete: "bg-sun",
  automne: "bg-coral",
  hiver: "bg-forest",
} as const;

/** Destinations accessibles selon la saison, d'après leurs meilleurs mois. */
export function SeasonGrid({ destinations }: { destinations: Destination[] }) {
  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line px-6 py-5">
        <h3 className="text-3xl">Les bonnes destinations selon la saison</h3>
        <p className="text-sm text-muted">D&apos;après les meilleurs mois de chaque destination.</p>
      </div>
      <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {SEASONS.map((season) => {
          const list = destinationsInSeason(destinations, season.months);
          const pivot = season.months[1];
          return (
            <li key={season.key} className="flex flex-col gap-4 bg-paper p-6">
              <div className="flex items-center gap-3">
                <span aria-hidden className={`size-3 rounded-full ${SEASON_ACCENT[season.key]}`} />
                <p className="font-display text-2xl text-forest">{season.label}</p>
                <span className="ml-auto figure text-sm text-muted">{list.length}</span>
              </div>
              <p className="text-xs font-semibold tracking-wide text-muted uppercase">{season.months.map((m) => MONTHS[m - 1]).join(" · ")}</p>
              <ul className="flex flex-wrap gap-1.5">
                {list.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/destination/${d.slug}`} className="chip px-3 py-1 text-xs">{d.name}</Link>
                  </li>
                ))}
              </ul>
              <Link href={`/recherche/?${toTripQuery({ ...DEFAULT_CRITERIA, month: pivot })}`} className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-coral-ink transition-all hover:gap-2.5">
                Partir en {MONTHS[pivot - 1]} <ArrowIcon className="size-4" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
