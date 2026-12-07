import Link from "next/link";
import type { BudgetInspiration } from "@/domain/editorial";
import { formatEuros } from "@/domain/format";
import { BUDGET_PAGE_AMOUNTS, budgetPageSlug } from "@/domain/seo";
import { toTripQuery } from "@/lib/trip-query";
import { ArrowIcon } from "./brand/Icons";

const TONES = {
  sage: "bg-sage",
  paper: "bg-paper ring-1 ring-line",
  coral: "bg-coral-tint",
} as const;

/** Carte « Où partir avec X € ? » calculée par le moteur de recherche. */
export function BudgetIdeaCard({ idea, tone = "paper" }: { idea: BudgetInspiration; tone?: keyof typeof TONES }) {
  const { budget, criteria, fitting, closest } = idea;
  const searchHref = `/recherche/?${toTripQuery(criteria)}`;
  const hasLanding = (BUDGET_PAGE_AMOUNTS as readonly number[]).includes(budget);
  return (
    <article className={`flex h-full flex-col rounded-[var(--radius-card)] p-6 ${TONES[tone]}`}>
      <p className="eyebrow">Où partir avec</p>
      <h3 className="mt-2 font-display text-7xl leading-none text-forest">
        {formatEuros(budget).replace(/ €$/, "")}
        <span className="text-4xl text-coral-ink"> €</span>
      </h3>
      <p className="mt-3 text-sm font-semibold text-ink/80">
        {criteria.days} jours en solo au départ de Paris, en confort économique
      </p>

      {fitting.length > 0 ? (
        <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
          {fitting.slice(0, 3).map((r) => (
            <li key={r.destination.slug}>
              <Link href={`/destination/${r.destination.slug}?${toTripQuery(criteria)}`} className="flex items-baseline justify-between gap-3 py-2.5 font-semibold hover:text-forest">
                <span>{r.destination.name}</span>
                <span className="figure text-forest">{formatEuros(r.estimate.total)}</span>
              </Link>
            </li>
          ))}
          {fitting.length > 3 && <li className="py-2.5 text-sm text-muted">et {fitting.length - 3} autre{fitting.length - 3 > 1 ? "s" : ""}</li>}
        </ul>
      ) : (
        closest && (
          <p className="mt-5 border-y border-ink/10 py-3 text-sm leading-relaxed">
            Aucun séjour avec vol ne tient dans ce budget pour l&apos;instant. Le plus proche est{" "}
            <Link href={`/destination/${closest.destination.slug}?${toTripQuery(criteria)}`} className="link">
              {closest.destination.name}
            </Link>{" "}
            à <span className="figure">{formatEuros(closest.estimate.total)}</span> pour {criteria.days} jours.
            <span className="annotation mt-1 block text-base">Essayez un séjour plus court ou un confort plus simple.</span>
          </p>
        )
      )}

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5">
        <Link href={searchHref} className="inline-flex items-center gap-1.5 text-sm font-bold text-coral-ink transition-all hover:gap-2.5">
          Ajuster ces critères <ArrowIcon className="size-4" />
        </Link>
        {hasLanding && (
          <Link href={`/${budgetPageSlug({ budget, travellers: 1 })}`} className="text-sm font-semibold text-muted underline underline-offset-4 hover:text-forest">
            Le guide {formatEuros(budget)}
          </Link>
        )}
      </div>
    </article>
  );
}
