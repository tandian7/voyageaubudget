import type { Metadata } from "next";
import Link from "next/link";
import { destinationRepository } from "@/data/repository";
import { estimateTripBudget } from "@/domain/budget";
import { formatEuros } from "@/domain/format";
import { REFERENCE_TRIP } from "@/lib/trip-query";

export const metadata: Metadata = {
  title: "Toutes les destinations et leur budget",
  description: "Budget estimé d'une semaine pour chaque destination au départ de Paris : vol, hébergement, repas et activités.",
  alternates: { canonical: "destinations/" },
};

export default async function DestinationsPage() {
  const destinations = await destinationRepository.list();
  const rows = destinations
    .map((d) => ({ d, est: estimateTripBudget(d, REFERENCE_TRIP) }))
    .sort((a, b) => a.est.total - b.est.total);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Destinations</h1>
      <p className="text-stone-600">Budget estimé pour 7 jours, 1 voyageur, confort standard, départ de Paris.</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {rows.map(({ d, est }) => (
          <li key={d.slug}>
            <Link href={`/destination/${d.slug}`} className="flex items-center justify-between rounded-xl bg-white p-4 ring-1 ring-stone-200 hover:ring-brand-500">
              <span>
                <span className="block font-semibold">{d.name}</span>
                <span className="text-sm text-stone-500">{d.region}</span>
              </span>
              <span className="text-right">
                <span className="block font-bold">{formatEuros(est.total)}</span>
                <span className="text-xs text-stone-500">{formatEuros(est.perDay)} / jour</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
