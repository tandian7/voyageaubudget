import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BudgetCalculator } from "@/components/BudgetCalculator";
import { CalculatorFromUrl } from "@/components/CalculatorFromUrl";
import { EstimateNotice } from "@/components/EstimateNotice";
import { SourcesList } from "@/components/SourcesList";
import { destinationRepository } from "@/data/repository";
import { estimateTripBudget } from "@/domain/budget";
import { formatEuros } from "@/domain/format";
import type { Destination } from "@/domain/types";
import { DEFAULT_CRITERIA, MONTHS, REFERENCE_TRIP } from "@/lib/trip-query";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await destinationRepository.list()).map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const destination = await destinationRepository.getBySlug((await params).slug);
  if (!destination) return {};
  const week = estimateTripBudget(destination, REFERENCE_TRIP);
  return {
    title: `Budget pour voyager : ${destination.name}, combien ça coûte ?`,
    description: `Combien coûte un voyage ${destination.name} ? Environ ${formatEuros(week.total)} pour une semaine en solo au départ de Paris. Détail vol, hébergement, repas, transport et activités.`,
    alternates: { canonical: `destination/${destination.slug}/` },
  };
}

export default async function DestinationPage({ params }: Props) {
  const destination = await destinationRepository.getBySlug((await params).slug);
  if (!destination) notFound();
  const { origin, days, travellers, comfort } = DEFAULT_CRITERIA;
  const all = await destinationRepository.list();
  const similar = destination.similar
    .map((slug) => all.find((d) => d.slug === slug))
    .filter((d): d is Destination => d !== undefined);
  const c = destination.costs;
  const reference = estimateTripBudget(destination, REFERENCE_TRIP);

  return (
    <article className="space-y-10">
      <header className="space-y-3">
        <p className="text-sm text-stone-500">
          <Link href="/destinations" className="hover:underline">Destinations</Link> › {destination.region}
        </p>
        <h1 className="text-3xl font-bold">Budget pour voyager : {destination.name}</h1>
        <p className="max-w-3xl text-lg text-stone-600">{destination.summary}</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Calculez votre budget</h2>
        <Suspense fallback={<BudgetCalculator destination={destination} initial={{ origin, days, travellers, comfort }} />}>
          <CalculatorFromUrl destination={destination} />
        </Suspense>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <InfoCard title="Coûts de référence">
          <p className="mb-2 font-medium">
            Budget moyen : ~{formatEuros(reference.perDay)} / jour en solo (vol compris, 7 jours, confort standard)
          </p>
          <ul className="space-y-1">
            <li>Vol A/R depuis Paris : ~{formatEuros(c.flight.paris.value)} / pers.</li>
            <li>
              Hébergement (chambre double / nuit) : {formatEuros(c.accommodationPerNight.economique.value)} à{" "}
              {formatEuros(c.accommodationPerNight.confort.value)}
            </li>
            <li>Repas / jour / pers. : {formatEuros(c.mealsPerDay.economique.value)} à {formatEuros(c.mealsPerDay.confort.value)}</li>
            <li>Transport local / jour : ~{formatEuros(c.localTransportPerDay.value)}</li>
            <li>Activités et entrées / jour : ~{formatEuros(c.activitiesPerDay.value)}</li>
            <li>Excursion à la journée : ~{formatEuros(c.excursion.value)}</li>
          </ul>
          <EstimateNotice estimate={reference} />
        </InfoCard>
        <InfoCard title="Meilleure période">
          <p>{destination.bestMonths.map((m) => MONTHS[m - 1]).join(", ")}.</p>
          <p className="mt-2 text-stone-600">{destination.climate}</p>
        </InfoCard>
        <InfoCard title="Incontournables">
          <ul className="list-inside list-disc">{destination.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        </InfoCard>
        <InfoCard title="Formalités et infos pratiques">
          <p>{destination.entryRequirements}</p>
          <p className="mt-2">Monnaie : {destination.localCurrency} · Vol : ~{destination.flightDurationHours} h depuis Paris.</p>
        </InfoCard>
        <InfoCard title="Conseils pour réduire le budget">
          <ul className="list-inside list-disc">{destination.tips.map((t) => <li key={t}>{t}</li>)}</ul>
        </InfoCard>
        <InfoCard title="Destinations similaires">
          <ul className="space-y-1">
            {similar.map((d) => (
              <li key={d.slug}>
                <Link href={`/destination/${d.slug}`} className="text-brand-700 hover:underline">{d.name}</Link>
              </li>
            ))}
          </ul>
        </InfoCard>
      </section>

      <SourcesList destination={destination} />
    </article>
  );
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-white p-4 text-sm ring-1 ring-stone-200">
      <h2 className="mb-2 text-base font-semibold">{title}</h2>
      {children}
    </div>
  );
}
