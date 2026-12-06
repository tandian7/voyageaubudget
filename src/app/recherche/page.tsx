import type { Metadata } from "next";
import { ResultCard } from "@/components/ResultCard";
import { SearchForm } from "@/components/SearchForm";
import { destinationRepository } from "@/data/repository";
import { formatEuros } from "@/domain/format";
import { searchDestinations } from "@/domain/search";
import { MONTHS, ORIGINS, parseTripQuery } from "@/lib/trip-query";

export const metadata: Metadata = {
  title: "Résultats de recherche",
  robots: { index: false, follow: true },
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const criteria = parseTripQuery(await searchParams);
  const results = searchDestinations(await destinationRepository.list(), criteria);
  const fitting = results.filter((r) => r.feasibility !== "depassement");
  const over = results.filter((r) => r.feasibility === "depassement");

  return (
    <div className="space-y-8">
      <SearchForm initial={criteria} />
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
