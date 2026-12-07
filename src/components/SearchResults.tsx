"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { formatEuros } from "@/domain/format";
import { searchDestinations, type SearchCriteria, type SearchResult } from "@/domain/search";
import type { Destination } from "@/domain/types";
import { MONTHS, ORIGINS, parseTripQuery } from "@/lib/trip-query";
import { ResultCard } from "./ResultCard";
import { SearchForm } from "./SearchForm";

/** Lit les critères dans l'URL côté navigateur (site exporté en statique). */
export function SearchResults({ destinations }: { destinations: Destination[] }) {
  const searchParams = useSearchParams();
  const criteria = parseTripQuery(Object.fromEntries(searchParams.entries()));
  const results = searchDestinations(destinations, criteria);
  // Destination souhaitée (facultative) : mise en avant en tête des résultats.
  const wanted = results.find((r) => r.destination.slug === searchParams.get("destination"));
  const rest = results.filter((r) => r !== wanted);
  const fitting = rest.filter((r) => r.feasibility !== "depassement");
  const over = rest.filter((r) => r.feasibility === "depassement");
  const fittingCount = fitting.length + (wanted && wanted.feasibility !== "depassement" ? 1 : 0);
  const options = destinations.map((d) => ({ slug: d.slug, name: d.name }));
  // « Une idée de voyage » : une destination tirée au hasard parmi celles qui tiennent dans le budget.
  const ideaPool = results.filter((r) => r.feasibility !== "depassement");
  const wantsIdea = searchParams.get("idee") === "1";

  return (
    <div className="shell space-y-14 pt-10 sm:pt-14">
      <section className="rise space-y-8">
        <div className="max-w-4xl space-y-4">
          <h1 className="text-5xl leading-[0.98] sm:text-6xl">
            <span className="figure font-display font-normal">{fittingCount}</span> destination{fittingCount > 1 ? "s" : ""} pour{" "}
            <span className="brush">{formatEuros(criteria.budget)}</span>
          </h1>
          <p className="text-lg text-muted">
            {criteria.days} jours, {criteria.travellers} voyageur{criteria.travellers > 1 ? "s" : ""}, départ de {ORIGINS[criteria.origin]}
            {criteria.month ? ` en ${MONTHS[criteria.month - 1]}` : ""}. Classées de la moins chère à la plus chère.
          </p>
        </div>
        {/* key : réinitialise les valeurs par défaut du formulaire quand l'URL change */}
        <SearchForm key={searchParams.toString()} initial={criteria} destinations={options} selectedDestination={wanted?.destination.slug} />
      </section>

      {wantsIdea && ideaPool.length > 0 && <TripIdea key={searchParams.toString()} pool={ideaPool} criteria={criteria} />}

      {wanted && (
        <section className="space-y-4">
          <h2 className="text-3xl">Votre destination</h2>
          <ul>
            <ResultCard result={wanted} criteria={criteria} highlight />
          </ul>
        </section>
      )}

      <section className="space-y-4">
        {(wanted || wantsIdea) && fitting.length > 0 && (
          <h2 className="text-3xl">{wanted ? "Autres destinations dans votre budget" : "Toutes les destinations dans votre budget"}</h2>
        )}
        {fittingCount === 0 && (
          <p className="rounded-2xl bg-sun-tint p-4 font-medium text-sun-ink">
            Aucune destination ne tient dans ce budget. Essayez de réduire la durée, le niveau de confort ou le nombre de voyageurs.
          </p>
        )}
        <ul className="space-y-4">
          {fitting.map((r) => <ResultCard key={r.destination.slug} result={r} criteria={criteria} />)}
        </ul>
      </section>

      {over.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-baseline gap-3">
            <h2 className="text-3xl">Au-dessus de votre budget</h2>
            <span className="annotation text-base">pour rêver un peu</span>
          </div>
          <ul className="space-y-4 opacity-95">
            {over.map((r) => <ResultCard key={r.destination.slug} result={r} criteria={criteria} />)}
          </ul>
        </section>
      )}
    </div>
  );
}

/** Tirage au sort d'une destination ; « Une autre idée » en tire une différente. */
function TripIdea({ pool, criteria }: { pool: SearchResult[]; criteria: SearchCriteria }) {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * pool.length));
  const another = () => setIndex((i) => (i + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length);
  const idea = pool[index];
  return (
    <section aria-live="polite" className="space-y-4 rounded-[var(--radius-card)] bg-sage p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-3xl">Votre idée de voyage</h2>
          <p className="text-muted">Tirée au hasard parmi les {pool.length} destinations qui tiennent dans votre budget.</p>
        </div>
        {pool.length > 1 && (
          <button type="button" onClick={another} className="btn-forest">
            Une autre idée
          </button>
        )}
      </div>
      <ul>
        <ResultCard key={idea.destination.slug} result={idea} criteria={criteria} highlight />
      </ul>
    </section>
  );
}
