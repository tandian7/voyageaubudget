import Link from "next/link";
import { formatEuros } from "@/domain/format";
import type { SearchCriteria, SearchResult } from "@/domain/search";
import { toTripQuery } from "@/lib/trip-query";
import { EstimateNotice } from "./EstimateNotice";
import { FeasibilityBadge } from "./FeasibilityBadge";

export function ResultCard({ result, criteria }: { result: SearchResult; criteria: SearchCriteria }) {
  const { destination, estimate, feasibility, remaining, inSeason } = result;
  return (
    <li className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-stone-200 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-semibold">{destination.name}</h3>
          <FeasibilityBadge feasibility={feasibility} />
          {inSeason !== undefined && (
            <span className={`text-xs ${inSeason ? "text-brand-600" : "text-stone-500"}`}>
              {inSeason ? "Bonne saison" : "Hors meilleure saison"}
            </span>
          )}
        </div>
        <p className="text-sm text-stone-500">
          {destination.region} · {destination.flightDurationHours} h de vol · {formatEuros(estimate.perPerson)} / pers.
        </p>
        <EstimateNotice estimate={estimate} />
      </div>
      <div className="flex items-center gap-4 sm:text-right">
        <div>
          <p className="text-xl font-bold">{formatEuros(estimate.total)}</p>
          <p className={`text-xs ${remaining >= 0 ? "text-stone-500" : "text-rose-600"}`}>
            {remaining >= 0 ? `${formatEuros(remaining)} de marge` : `${formatEuros(-remaining)} au-dessus`}
          </p>
        </div>
        <Link
          href={`/destination/${destination.slug}?${toTripQuery(criteria)}`}
          className="rounded-lg border border-brand-500 px-3 py-1.5 text-sm font-semibold text-brand-700 hover:bg-brand-50"
        >
          Détail
        </Link>
      </div>
    </li>
  );
}
