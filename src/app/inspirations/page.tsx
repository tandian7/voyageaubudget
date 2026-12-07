import type { Metadata } from "next";
import Link from "next/link";
import { BudgetIdeaCard } from "@/components/BudgetIdeaCard";
import { PageHeader, SectionHeading } from "@/components/ui/Editorial";
import { destinationRepository } from "@/data/repository";
import { budgetInspiration } from "@/domain/editorial";
import { formatEuros } from "@/domain/format";
import { BUDGET_PAGE_AMOUNTS, BUDGET_PAGE_TRIP, budgetPageSlug, buildBudgetPage } from "@/domain/seo";
import { DEFAULT_CRITERIA, MONTHS, toTripQuery } from "@/lib/trip-query";

export const metadata: Metadata = {
  title: "Idées de voyage par budget et par saison",
  description:
    "Où partir avec 300 €, 500 €, 1 000 € ou plus ? Et où partir selon le mois ? Des idées de destinations calculées à partir de budgets estimés.",
  alternates: { canonical: "inspirations/" },
};

export default async function InspirationsPage() {
  const destinations = await destinationRepository.list();
  const ideas = [300, 500, 1000].map((b) => budgetInspiration(destinations, b));
  const guides = BUDGET_PAGE_AMOUNTS.map((budget) => ({
    budget,
    solo: buildBudgetPage(destinations, { budget, travellers: 1 }).results.length,
    duo: buildBudgetPage(destinations, { budget, travellers: 2 }).results.length,
  }));

  return (
    <>
      <PageHeader
        eyebrow={<><Link href="/" className="hover:text-forest">Accueil</Link> <span aria-hidden>/</span> Inspirations</>}
        title={<>Et si on partait <em className="brush text-coral-ink">avec ça ?</em></>}
        intro="Partez de votre budget ou du mois de départ, nous calculons les destinations qui s'y prêtent."
      />

      <section className="shell space-y-8">
        <SectionHeading title="Trois budgets, trois idées" intro="Pour un départ de Paris en solo et en confort économique." />
        <ul className="grid gap-5 md:grid-cols-3">
          {ideas.map((idea, i) => (
            <li key={idea.budget}>
              <BudgetIdeaCard idea={idea} tone={(["sage", "paper", "coral"] as const)[i % 3]} />
            </li>
          ))}
        </ul>
      </section>

      <section className="shell mt-24 space-y-8">
        <SectionHeading
          title="Les guides par budget"
          intro={`Chaque guide suppose ${BUDGET_PAGE_TRIP.days} jours au départ de Paris, en confort économique.`}
        />
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <li key={g.budget} className="flex flex-col gap-4 bg-paper p-6">
              <p className="font-display text-5xl leading-none text-forest">{formatEuros(g.budget)}</p>
              <div className="mt-auto grid grid-cols-2 gap-2">
                <GuideLink href={`/${budgetPageSlug({ budget: g.budget, travellers: 1 })}`} label="En solo" count={g.solo} />
                <GuideLink href={`/${budgetPageSlug({ budget: g.budget, travellers: 2 })}`} label="À deux" count={g.duo} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell mt-24 space-y-8">
        <SectionHeading title="Où partir selon la saison" intro="Les destinations dont c'est l'une des meilleures périodes." />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MONTHS.map((month, i) => {
            const list = destinations.filter((d) => d.bestMonths.includes(i + 1));
            return (
              <li key={month} className="card flex flex-col gap-3 p-5">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-2xl capitalize">{month}</h3>
                </div>
                {list.length === 0 && (
                  <p className="text-sm text-muted">Aucune destination de notre sélection n&apos;est à son meilleur ce mois-ci.</p>
                )}
                <ul className="flex flex-wrap gap-1.5">
                  {list.map((d) => (
                    <li key={d.slug}>
                      <Link href={`/destination/${d.slug}`} className="chip px-3 py-1 text-xs">{d.name}</Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/recherche/?${toTripQuery({ ...DEFAULT_CRITERIA, month: i + 1 })}`} className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-bold text-coral-ink underline-offset-4 hover:underline">
                  Chercher pour {month}
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}

function GuideLink({ href, label, count }: { href: string; label: string; count: number }) {
  return (
    <Link href={href} className="group rounded-xl bg-sage/60 p-3 transition hover:bg-forest hover:text-cream">
      <span className="block text-xs font-bold tracking-wider uppercase opacity-80">{label}</span>
      {count > 0 ? (
        <><span className="figure text-lg">{count}</span> <span className="text-sm">destination{count > 1 ? "s" : ""}</span></>
      ) : (
        <span className="text-sm">Aucune pour l&apos;instant</span>
      )}
    </Link>
  );
}
