import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResultCard } from "@/components/ResultCard";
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

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold">{page.h1}</h1>
        <p className="max-w-3xl text-lg text-stone-600">
          Pour {BUDGET_PAGE_TRIP.days} jours au départ de Paris en confort économique
          {p.travellers === 2 ? ", à deux (une chambre double partagée)" : ", en solo"}, voici les destinations dont le
          budget estimé — vol, hébergement, repas, transports, activités et marge pour imprévus — tient dans{" "}
          {formatEuros(p.budget)}.
        </p>
      </header>

      {page.results.length > 0 ? (
        <ul className="space-y-3">
          {page.results.map((r) => <ResultCard key={r.destination.slug} result={r} criteria={page.criteria} />)}
        </ul>
      ) : (
        <div className="space-y-3">
          <p className="rounded-lg bg-amber-50 p-3 text-amber-900">
            Aucune de nos destinations ne tient dans ce budget pour {BUDGET_PAGE_TRIP.days} jours. La plus proche :
          </p>
          {page.closest && (
            <ul>
              <ResultCard result={page.closest} criteria={page.criteria} />
            </ul>
          )}
        </div>
      )}

      <p className="text-sm text-stone-600">
        Vos critères sont différents ?{" "}
        <Link href={`/recherche?budget=${p.budget}&voyageurs=${p.travellers}`} className="text-brand-700 underline">
          Lancez une recherche personnalisée
        </Link>{" "}
        (durée, ville de départ, confort, période).
      </p>

      <nav className="space-y-2">
        <h2 className="text-lg font-semibold">Autres budgets</h2>
        <div className="flex flex-wrap gap-2">
          {BUDGET_PAGE_AMOUNTS.filter((b) => b !== p.budget).map((budget) => (
            <Link
              key={budget}
              href={`/${budgetPageSlug({ budget, travellers: p.travellers })}`}
              className="rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-stone-200 hover:ring-brand-500"
            >
              {formatEuros(budget)}{p.travellers === 2 ? " pour deux" : ""}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
