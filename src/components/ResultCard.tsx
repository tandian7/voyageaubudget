import Link from "next/link";
import { formatEuros } from "@/domain/format";
import type { SearchCriteria, SearchResult } from "@/domain/search";
import { toTripQuery } from "@/lib/trip-query";
import { DestinationVisual } from "./brand/DestinationVisual";
import { ArrowIcon, SunIcon } from "./brand/Icons";
import { EstimateNotice } from "./EstimateNotice";
import { FeasibilityBadge } from "./FeasibilityBadge";

export function ResultCard({ result, criteria, highlight = false }: { result: SearchResult; criteria: SearchCriteria; highlight?: boolean }) {
  const { destination, estimate, feasibility, remaining, inSeason } = result;
  const href = `/destination/${destination.slug}?${toTripQuery(criteria)}`;
  return (
    <li className={`card group relative grid overflow-hidden sm:grid-cols-[11rem_1fr] ${highlight ? "ring-2 ring-coral" : ""}`}>
      <div className="relative aspect-[16/7] overflow-hidden sm:aspect-auto">
        <DestinationVisual destination={destination} className="absolute inset-0 size-full transition duration-700 group-hover:scale-105" />
      </div>
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[1.75rem] leading-tight">
              <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
                {destination.name}
              </Link>
            </h3>
            <FeasibilityBadge feasibility={feasibility} />
            {inSeason !== undefined && (
              <span className={`inline-flex items-center gap-1 text-xs font-semibold ${inSeason ? "text-forest" : "text-muted"}`}>
                {inSeason && <SunIcon className="size-3.5 text-coral-ink" />}
                {inSeason ? "Bonne saison" : "Hors meilleure saison"}
              </span>
            )}
          </div>
          <p className="text-sm text-muted">
            {destination.region}, {destination.flightDurationHours.toLocaleString("fr-FR")} h de vol,{" "}
            <span className="font-semibold text-ink">{formatEuros(estimate.perPerson)}</span> par personne
          </p>
          <EstimateNotice estimate={estimate} />
        </div>
        <div className="flex items-end justify-between gap-5 sm:flex-col sm:items-end sm:text-right">
          <div>
            <p className="figure text-3xl text-forest">{formatEuros(estimate.total)}</p>
            <p className={`text-xs font-semibold ${remaining >= 0 ? "text-muted" : "text-coral-deep"}`}>
              {remaining >= 0 ? `${formatEuros(remaining)} de marge` : `${formatEuros(-remaining)} au-dessus`}
            </p>
          </div>
          <span aria-hidden className="inline-flex items-center gap-1.5 text-sm font-bold text-coral-ink transition group-hover:gap-2.5">
            Détail <ArrowIcon className="size-4" />
          </span>
        </div>
      </div>
    </li>
  );
}
