import type { Metadata } from "next";
import Link from "next/link";
import { DestinationCard } from "@/components/DestinationCard";
import { EstimateNotice } from "@/components/EstimateNotice";
import { PageHeader, SectionHeading } from "@/components/ui/Editorial";
import { destinationRepository } from "@/data/repository";
import { estimateTripBudget } from "@/domain/budget";
import { recommendedStay } from "@/domain/editorial";
import { formatEuros } from "@/domain/format";
import { MONTHS, REFERENCE_TRIP } from "@/lib/trip-query";

export const metadata: Metadata = {
  title: "Toutes les destinations et leur budget",
  description: "Budget estimé d'une semaine pour chaque destination au départ de Paris, avec le vol, l'hébergement, les repas et les activités.",
  alternates: { canonical: "destinations/" },
};

export default async function DestinationsPage() {
  const destinations = await destinationRepository.list();
  const rows = destinations
    .map((d) => ({ d, est: estimateTripBudget(d, REFERENCE_TRIP) }))
    .sort((a, b) => a.est.total - b.est.total);
  const oldest = rows.reduce((acc, r) => (r.est.updatedAt < acc.updatedAt ? r.est : acc), rows[0].est);
  const weakest = rows.some((r) => r.est.reliability === "faible") ? "faible" : rows.some((r) => r.est.reliability === "moyenne") ? "moyenne" : "bonne";

  return (
    <>
      <PageHeader
        eyebrow={<><Link href="/" className="hover:text-forest">Accueil</Link> <span aria-hidden>/</span> Destinations</>}
        title={<>{rows.length} destinations, <em className="text-coral-ink">un budget clair.</em></>}
        intro="Budget estimé pour 7 jours, 1 voyageur, confort standard, départ de Paris. Classées de la moins chère à la plus chère."
      />

      <section className="shell">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(({ d, est }) => (
            <li key={d.slug}>
              <DestinationCard destination={d} estimate={est} headingLevel="h2" />
            </li>
          ))}
        </ul>
      </section>

      <section id="comparer" className="shell mt-24 space-y-8">
        <SectionHeading
          eyebrow="Comparateur"
          title="Toutes les destinations, côte à côte"
          intro="Chaque ligne repose sur les mêmes hypothèses, 7 jours en solo et en confort standard, au départ de Paris."
        />
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[42rem] text-sm">
            <caption className="sr-only">Comparaison du budget des destinations</caption>
            <thead>
              <tr className="border-b border-line text-left text-[0.7rem] font-bold tracking-wider text-muted uppercase">
                <th scope="col" className="px-5 py-4">Destination</th>
                <th scope="col" className="px-5 py-4 text-right">Budget 7 j</th>
                <th scope="col" className="px-5 py-4 text-right">Par jour</th>
                <th scope="col" className="px-5 py-4 text-right">Vol</th>
                <th scope="col" className="px-5 py-4">Durée conseillée</th>
                <th scope="col" className="px-5 py-4">Meilleure période</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ d, est }) => (
                <tr key={d.slug} className="border-b border-line transition last:border-0 hover:bg-sage/30">
                  <th scope="row" className="px-5 py-3.5 text-left">
                    <Link href={`/destination/${d.slug}`} className="font-display text-lg font-normal text-forest hover:text-coral-ink">{d.name}</Link>
                    <span className="block text-xs font-medium text-muted">{d.region}</span>
                  </th>
                  <td className="figure px-5 py-3.5 text-right text-base text-forest">{formatEuros(est.total)}</td>
                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums">{formatEuros(est.perDay)}</td>
                  <td className="px-5 py-3.5 text-right tabular-nums">{d.flightDurationHours.toLocaleString("fr-FR")} h</td>
                  <td className="px-5 py-3.5">{recommendedStay(d.flightDurationHours)}</td>
                  <td className="px-5 py-3.5 text-muted">{d.bestMonths.map((m) => MONTHS[m - 1]).join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <EstimateNotice estimate={{ reliability: weakest, updatedAt: oldest.updatedAt }} />
      </section>
    </>
  );
}
