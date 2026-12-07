import Link from "next/link";
import { recommendedStay } from "@/domain/editorial";
import { formatEuros } from "@/domain/format";
import type { BudgetEstimate, Destination } from "@/domain/types";
import { DestinationVisual } from "./brand/DestinationVisual";
import { ClockIcon, PlaneIcon } from "./brand/Icons";


/** Carte éditoriale d'une destination : visuel, pays, budget estimé et repères essentiels. */
export function DestinationCard({
  destination: d,
  estimate,
  feature = false,
  headingLevel: H = "h3",
}: {
  destination: Destination;
  /** Estimation du voyage de référence (7 jours, solo, confort standard). */
  estimate: BudgetEstimate;
  feature?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <Link href={`/destination/${d.slug}`} className="card card-link group flex h-full flex-col overflow-hidden">
      <div className={`relative overflow-hidden ${feature ? "aspect-[4/3] lg:aspect-auto lg:min-h-[22rem] lg:flex-1" : "aspect-[4/3]"}`}>
        <DestinationVisual destination={d} className="absolute inset-0 size-full transition duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]" />
      </div>
      <div className={`flex flex-col gap-4 p-5 ${feature ? "lg:flex-none" : "flex-1"}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <H className={feature ? "text-4xl" : "text-[1.75rem] leading-tight"}>{d.name}</H>
            <p className="text-sm text-muted">{d.region}</p>
          </div>
          <div className="text-right">
            <p className="text-[0.65rem] font-bold tracking-wider text-muted uppercase">Budget estimé</p>
            <p className={`figure text-forest ${feature ? "text-3xl" : "text-2xl"}`}>{formatEuros(estimate.total)}</p>
            <p className="text-xs text-muted">7 jours en solo</p>
          </div>
        </div>
        <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line pt-4 text-xs font-semibold text-ink/80">
          <li className="inline-flex items-center gap-1.5"><ClockIcon className="size-4 text-coral-ink" />Idéal sur {recommendedStay(d.flightDurationHours)}</li>
          <li className="inline-flex items-center gap-1.5"><PlaneIcon className="size-4 text-coral-ink" />{d.flightDurationHours.toLocaleString("fr-FR")} h de vol</li>
        </ul>
        {feature && <p className="text-sm leading-relaxed text-muted">{d.summary}</p>}
      </div>
    </Link>
  );
}
