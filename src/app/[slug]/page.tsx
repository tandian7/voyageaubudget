import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/brand/Icons";
import { ResultCard } from "@/components/ResultCard";
import { PageHeader } from "@/components/ui/Editorial";
import { destinationRepository } from "@/data/repository";
import { formatEuros } from "@/domain/format";
import { BUDGET_PAGE_AMOUNTS, BUDGET_PAGE_TRIP, budgetPageSlug, budgetPageSlugs, buildBudgetPage, parseBudgetSlug } from "@/domain/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return budgetPageSlugs().map((slug) => ({ slug }));
}

async function loadPage(slug: string) {
  const params = parseBudgetSlug(slug);
  if (!params) return null;
  return { params, page: buildBudgetPage(await destinationRepository.list(), params) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const loaded = await loadPage((await params).slug);
  if (!loaded) return {};
  return {
    title: { absolute: loaded.page.title },
    description: loaded.page.description,
    alternates: { canonical: `${loaded.page.slug}/` },
  };
}

export default async function BudgetLandingPage({ params }: Props) {
  const loaded = await loadPage((await params).slug);
  if (!loaded) notFound();
  const { page, params: p } = loaded;
  const other = p.travellers === 2 ? 1 : 2;

  return (
    <>
      <PageHeader
        eyebrow={<><Link href="/inspirations" className="hover:text-forest">Inspirations</Link> <span aria-hidden>/</span> Par budget</>}
        title={page.h1}
        intro={
          <p>
            Pour {BUDGET_PAGE_TRIP.days} jours au départ de Paris en confort économique
            {p.travellers === 2 ? ", à deux (une chambre double partagée)" : ", en solo"}, voici les destinations dont le
            budget estimé tient dans {formatEuros(p.budget)}. Il comprend le vol, l&apos;hébergement, les repas, les
            transports, les activités et une marge pour imprévus.
          </p>
        }
      >
        <div className="mt-8 flex flex-wrap gap-2">
          <span className="chip bg-forest text-cream ring-0 hover:bg-forest">{p.travellers === 2 ? "À deux" : "En solo"}</span>
          <Link href={`/${budgetPageSlug({ budget: p.budget, travellers: other })}`} className="chip">
            {other === 2 ? "Voir pour deux" : "Voir en solo"}
          </Link>
        </div>
      </PageHeader>

      <section className="shell space-y-8">
        {page.results.length > 0 ? (
          <ul className="space-y-4">
            {page.results.map((r) => <ResultCard key={r.destination.slug} result={r} criteria={page.criteria} />)}
          </ul>
        ) : (
          <div className="space-y-4">
            <p className="rounded-2xl bg-sun-tint p-4 font-medium text-sun-ink">
              Aucune de nos destinations ne tient dans ce budget pour {BUDGET_PAGE_TRIP.days} jours. La plus proche :
            </p>
            {page.closest && (
              <ul>
                <ResultCard result={page.closest} criteria={page.criteria} />
              </ul>
            )}
          </div>
        )}

        <div className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-sage p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-2xl text-forest">Vos critères sont différents ?</p>
          <Link href={`/recherche?budget=${p.budget}&voyageurs=${p.travellers}`} className="btn-forest">
            Lancez une recherche personnalisée <ArrowIcon className="size-4" />
          </Link>
        </div>
        <p className="-mt-4 text-sm text-muted">Vous pouvez modifier la durée, la ville de départ, le confort et la période.</p>

        <nav aria-labelledby="autres-budgets" className="space-y-3 pt-6">
          <h2 id="autres-budgets" className="text-3xl">Autres budgets</h2>
          <div className="flex flex-wrap gap-2">
            {BUDGET_PAGE_AMOUNTS.filter((b) => b !== p.budget).map((budget) => (
              <Link key={budget} href={`/${budgetPageSlug({ budget, travellers: p.travellers })}`} className="chip">
                {formatEuros(budget)}{p.travellers === 2 ? " pour deux" : ""}
              </Link>
            ))}
          </div>
        </nav>
      </section>
    </>
  );
}
