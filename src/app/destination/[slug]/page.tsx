import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DestinationVisual } from "@/components/brand/DestinationVisual";
import { ArrowIcon, CalendarIcon, ClockIcon, CoinIcon, PlaneIcon } from "@/components/brand/Icons";
import { BudgetCalculator } from "@/components/BudgetCalculator";
import { CalculatorFromUrl } from "@/components/CalculatorFromUrl";
import { EstimateNotice } from "@/components/EstimateNotice";
import { SourcesList } from "@/components/SourcesList";
import { SectionHeading } from "@/components/ui/Editorial";
import { destinationRepository } from "@/data/repository";
import { estimateTripBudget } from "@/domain/budget";
import { recommendedStay } from "@/domain/editorial";
import { formatEuros } from "@/domain/format";
import type { Destination } from "@/domain/types";
import { DEFAULT_CRITERIA, MONTHS, REFERENCE_TRIP } from "@/lib/trip-query";

const MONTH_ABBR = ["jan", "fév", "mar", "avr", "mai", "juin", "juil", "aoû", "sep", "oct", "nov", "déc"];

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
    <article>
      {/* ——— En-tête éditorial ——— */}
      <header className="shell grid items-center gap-10 pt-10 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="rise space-y-6">
          <p className="eyebrow">
            <Link href="/destinations" className="hover:text-forest">Destinations</Link>
            <span aria-hidden>/</span>
            {destination.region}
          </p>
          <h1 className="text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
            Budget pour voyager : <em className="brush text-coral-ink">{destination.name}</em>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{destination.summary}</p>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-4">
            <KeyFigure icon={<CoinIcon className="size-4" />} label="Par jour, solo" value={`~${formatEuros(reference.perDay)}`} />
            <KeyFigure icon={<PlaneIcon className="size-4" />} label="Vol A/R Paris" value={`~${formatEuros(c.flight.paris.value)}`} />
            <KeyFigure icon={<ClockIcon className="size-4" />} label="Durée conseillée" value={recommendedStay(destination.flightDurationHours)} small />
            <KeyFigure icon={<CalendarIcon className="size-4" />} label="Temps de vol" value={`${destination.flightDurationHours.toLocaleString("fr-FR")} h`} />
          </dl>
        </div>
        <div className="rise-2 relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-t-[999px] rounded-b-[2rem] ring-1 ring-line lg:max-w-none">
          <DestinationVisual destination={destination} className="absolute inset-0 size-full" priority flightPath />
        </div>
      </header>

      {/* ——— Calculateur ——— */}
      <section id="calculateur" className="shell mt-20 scroll-mt-24 space-y-8">
        <SectionHeading num="01" eyebrow="Calculateur" title="Calculez votre budget" intro="Ajustez la durée, le nombre de voyageurs, la ville de départ et le confort : tout se recalcule instantanément." />
        <Suspense fallback={<BudgetCalculator destination={destination} initial={{ origin, days, travellers, comfort }} />}>
          <CalculatorFromUrl destination={destination} />
        </Suspense>
      </section>

      {/* ——— Guide pratique ——— */}
      <section className="shell mt-20 space-y-8">
        <SectionHeading num="02" eyebrow="Le guide" title={<>Bien préparer son voyage : <span className="text-coral-ink italic">{destination.name}</span></>} />
        <div className="grid gap-5 lg:grid-cols-12">
          <InfoCard title="Coûts de référence" className="bg-sage ring-0 lg:col-span-7">
            <p className="mb-4 font-semibold text-forest">
              Budget moyen : ~{formatEuros(reference.perDay)} / jour en solo (vol compris, 7 jours, confort standard)
            </p>
            <ul className="divide-y divide-ink/10">
              <CostRow label="Vol A/R depuis Paris" value={`~${formatEuros(c.flight.paris.value)} / pers.`} />
              <CostRow label="Hébergement (chambre double / nuit)" value={`${formatEuros(c.accommodationPerNight.economique.value)} à ${formatEuros(c.accommodationPerNight.confort.value)}`} />
              <CostRow label="Repas / jour / pers." value={`${formatEuros(c.mealsPerDay.economique.value)} à ${formatEuros(c.mealsPerDay.confort.value)}`} />
              <CostRow label="Transport local / jour" value={`~${formatEuros(c.localTransportPerDay.value)}`} />
              <CostRow label="Activités et entrées / jour" value={`~${formatEuros(c.activitiesPerDay.value)}`} />
              <CostRow label="Excursion à la journée" value={`~${formatEuros(c.excursion.value)}`} />
            </ul>
            <EstimateNotice estimate={reference} className="mt-3" />
          </InfoCard>

          <InfoCard title="Meilleure période" className="lg:col-span-5">
            <ol className="grid grid-cols-6 gap-1.5" aria-label="Calendrier des meilleurs mois">
              {MONTHS.map((m, i) => {
                const good = destination.bestMonths.includes(i + 1);
                return (
                  <li key={m} className={`rounded-lg py-2 text-center text-[0.7rem] font-bold uppercase ${good ? "bg-coral text-ink" : "bg-sage/50 text-muted"}`}>
                    <span aria-hidden>{MONTH_ABBR[i]}</span>
                    <span className="sr-only">{m} : {good ? "recommandé" : "moins favorable"}</span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4">{destination.bestMonths.map((m) => MONTHS[m - 1]).join(", ")}.</p>
            <p className="mt-2 text-muted">{destination.climate}</p>
          </InfoCard>

          <InfoCard title="Incontournables" className="lg:col-span-5">
            <ol className="space-y-2.5">
              {destination.highlights.map((h, i) => (
                <li key={h} className="flex items-baseline gap-3">
                  <span className="font-display text-xl text-coral-ink">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-semibold">{h}</span>
                </li>
              ))}
            </ol>
          </InfoCard>

          <InfoCard title="Formalités et infos pratiques" className="lg:col-span-7">
            <p>{destination.entryRequirements}</p>
            <p className="mt-3 font-semibold text-forest">
              Monnaie : {destination.localCurrency} · Vol : ~{destination.flightDurationHours.toLocaleString("fr-FR")} h depuis Paris.
            </p>
          </InfoCard>

          <InfoCard title="Conseils pour réduire le budget" className="border-2 border-dashed border-coral/60 bg-transparent ring-0 lg:col-span-7">
            <ul className="space-y-3">
              {destination.tips.map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-coral text-[0.7rem] font-bold text-ink">✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </InfoCard>

          <InfoCard title="Destinations similaires" className="lg:col-span-5">
            <ul className="space-y-2">
              {similar.map((d) => (
                <li key={d.slug}>
                  <Link href={`/destination/${d.slug}`} className="group flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-sage/50">
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-lg">
                      <DestinationVisual destination={d} className="absolute inset-0 size-full" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-lg leading-tight text-forest">{d.name}</span>
                      <span className="text-xs text-muted">{d.region}</span>
                    </span>
                    <ArrowIcon className="size-4 text-coral-ink transition group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </InfoCard>
        </div>
      </section>

      <section className="shell mt-16">
        <SourcesList destination={destination} />
      </section>
    </article>
  );
}

function InfoCard({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`card p-6 text-[0.95rem] leading-relaxed sm:p-7 ${className}`}>
      <h3 className="mb-4 text-2xl">{title}</h3>
      {children}
    </div>
  );
}

function CostRow({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex items-baseline justify-between gap-4 py-2.5">
      <span>{label}</span>
      <span className="shrink-0 font-bold tabular-nums text-forest">{value}</span>
    </li>
  );
}

function KeyFigure({ icon, label, value, small }: { icon: React.ReactNode; label: string; value: string; small?: boolean }) {
  return (
    <div className="bg-paper p-4">
      <dt className="flex items-center gap-1.5 text-[0.7rem] font-bold tracking-wider text-muted uppercase">
        <span className="text-coral-ink">{icon}</span>
        {label}
      </dt>
      <dd className={`figure mt-1 text-forest ${small ? "text-base" : "text-xl"}`}>{value}</dd>
    </div>
  );
}
