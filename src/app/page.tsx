import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";
import { destinationRepository } from "@/data/repository";
import { formatEuros } from "@/domain/format";
import { BUDGET_PAGE_AMOUNTS, budgetPageSlug } from "@/domain/seo";
import { DEFAULT_CRITERIA } from "@/lib/trip-query";

export default async function HomePage() {
  const destinations = await destinationRepository.list();
  return (
    <div className="space-y-12">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Découvrez où partir <span className="text-brand-600">selon votre budget</span>
        </h1>
        <p className="max-w-2xl text-lg text-stone-600">
          Indiquez combien vous voulez dépenser : nous estimons ce que votre voyage pourrait réellement coûter,
          vol, hébergement, repas et activités compris.
        </p>
        <SearchForm initial={DEFAULT_CRITERIA} />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Où partir avec…</h2>
        <div className="flex flex-wrap gap-2">
          {BUDGET_PAGE_AMOUNTS.flatMap((budget) =>
            ([1, 2] as const).map((travellers) => (
              <Link
                key={`${budget}-${travellers}`}
                href={`/${budgetPageSlug({ budget, travellers })}`}
                className="rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-stone-200 hover:ring-brand-500"
              >
                {formatEuros(budget)}{travellers === 2 ? " pour deux" : ""}
              </Link>
            )),
          )}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Destinations</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => (
            <li key={d.slug}>
              <Link href={`/destination/${d.slug}`} className="block rounded-xl bg-white p-4 ring-1 ring-stone-200 hover:ring-brand-500">
                <p className="font-semibold">{d.name}</p>
                <p className="text-sm text-stone-500">{d.region}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
