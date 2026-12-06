"use client";

import { useSearchParams } from "next/navigation";
import { formatEuros } from "@/domain/format";
import { searchDestinations } from "@/domain/search";
import type { Destination } from "@/domain/types";
import { MONTHS, ORIGINS, parseTripQuery } from "@/lib/trip-query";
import { ResultCard } from "./ResultCard";
import { SearchForm } from "./SearchForm";

/** Lit les critères dans l'URL côté navigateur (site exporté en statique). */
export function SearchResults({ destinations }: { destinations: Destination[] }) {
  const searchParams = useSearchParams();
  const criteria = parseTripQuery(Object.fromEntries(searchParams.entries()));
  const results = searchDestinations(destinations, criteria);
  const fitting = results.filter((r) => r.feasibility !== "depassement");
  const over = results.filter((r) => r.feasibility === "depassement");

  return (
    <div className="space-y-8">
      {/* key : réinitialise les valeurs par défaut du formulaire quand l'URL change */}
      <SearchForm key={searchParams.toString()} initial={criteria} />
      <section className="space-y-3">
        <h1 className="text-2xl font-bold">
          {fitting.length} destination{fitting.length > 1 ? "s" : ""} pour {formatEuros(criteria.budget)}
        </h1>
        <p className="text-stone-600">
          {criteria.days} jours · {criteria.travellers} voyageur{criteria.travellers > 1 ? "s" : ""} · départ de {ORIGINS[criteria.origin]}
          {criteria.month ? ` · en ${MONTHS[criteria.month - 1]}` : ""}. Classées de la moins chère à la plus chère.
        </p>
        {fitting.length === 0 && (
          <p className="rounded-lg bg-amber-50 p-3 text-amber-900">
            Aucune destination ne tient dans ce budget. Essayez de réduire la durée, le niveau de confort ou le nombre de voyageurs.
          </p>
        )}
        <ul className="space-y-3">
          {fitting.map((r) => <ResultCard key={r.destination.slug} result={r} criteria={criteria} />)}
        </ul>
      </section>
      {over.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Au-dessus de votre budget</h2>
          <ul className="space-y-3">
            {over.map((r) => <ResultCard key={r.destination.slug} result={r} criteria={criteria} />)}
          </ul>
        </section>
      )}
    </div>
  );
}
