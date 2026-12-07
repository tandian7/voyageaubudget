import type { SearchCriteria } from "@/domain/search";
import { BASE_PATH } from "@/lib/site";
import { COMFORTS, DEFAULT_CRITERIA, LIMITS, MONTHS, ORIGINS, TRIP_TYPES } from "@/lib/trip-query";
import { ArrowIcon } from "./brand/Icons";

export interface DestinationOption {
  slug: string;
  name: string;
}

/**
 * Formulaire GET : fonctionne sans JavaScript et produit des URL partageables.
 * Les quatre critères essentiels sont visibles ; départ, confort, type et période
 * restent dans « Plus de critères » (toujours envoyés avec le formulaire).
 */
export function SearchForm({
  initial,
  destinations,
  selectedDestination,
}: {
  initial: SearchCriteria;
  destinations: DestinationOption[];
  selectedDestination?: string;
}) {
  const refined =
    initial.origin !== DEFAULT_CRITERIA.origin || initial.comfort !== DEFAULT_CRITERIA.comfort || !!initial.tripType || !!initial.month;

  return (
    <form
      action={`${BASE_PATH}/recherche/`}
      method="get"
      role="search"
      aria-label="Trouver une destination selon votre budget"
      className="rounded-[1.75rem] bg-paper p-3 shadow-[0_30px_60px_-40px_rgb(23_63_53/0.55)] ring-1 ring-line sm:p-4"
    >
      <div className="grid gap-px overflow-hidden rounded-[1.25rem] bg-line sm:grid-cols-2 lg:grid-cols-[1.15fr_1.3fr_0.85fr_0.85fr]">
        <Cell label="Budget disponible" hint="€ au total">
          <input name="budget" type="number" inputMode="numeric" min={LIMITS.budget.min} max={LIMITS.budget.max} step={50} defaultValue={initial.budget} required className="cell-input figure text-2xl" />
        </Cell>
        <Cell label="Destination souhaitée">
          <select name="destination" defaultValue={selectedDestination ?? ""} className="cell-input">
            <option value="">Toutes, surprenez-moi</option>
            {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
          </select>
        </Cell>
        <Cell label="Durée" hint="jours">
          <input name="jours" type="number" inputMode="numeric" min={LIMITS.days.min} max={LIMITS.days.max} defaultValue={initial.days} required className="cell-input figure text-2xl" />
        </Cell>
        <Cell label="Voyageurs">
          <input name="voyageurs" type="number" inputMode="numeric" min={LIMITS.travellers.min} max={LIMITS.travellers.max} defaultValue={initial.travellers} required className="cell-input figure text-2xl" />
        </Cell>
      </div>

      <div className="flex flex-col gap-3 px-1 pt-3 sm:flex-row sm:items-start sm:justify-between">
        <details className="group flex-1" open={refined}>
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full px-3 py-2 text-sm font-bold text-forest transition hover:bg-sage/60 [&::-webkit-details-marker]:hidden">
            <span aria-hidden className="grid size-5 place-items-center rounded-full bg-sage text-xs transition group-open:rotate-45">+</span>
            Plus de critères
            <span className="font-medium text-muted">départ, confort, type, période</span>
          </summary>
          <div className="grid gap-3 px-1 pt-3 pb-1 sm:grid-cols-2 lg:grid-cols-4">
            <label className="field-label">
              Départ
              <select name="depart" defaultValue={initial.origin} className="field">
                {Object.entries(ORIGINS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
            <label className="field-label">
              Confort
              <select name="confort" defaultValue={initial.comfort} className="field">
                {Object.entries(COMFORTS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
            <label className="field-label">
              Type de voyage
              <select name="type" defaultValue={initial.tripType ?? ""} className="field">
                <option value="">Tous</option>
                {Object.entries(TRIP_TYPES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
            <label className="field-label">
              Période
              <select name="mois" defaultValue={initial.month ?? ""} className="field">
                <option value="">Indifférente</option>
                {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
              </select>
            </label>
          </div>
        </details>
        <button type="submit" className="btn-primary px-6 py-3.5 text-base sm:shrink-0">
          Trouver mes destinations
          <ArrowIcon className="size-4" />
        </button>
      </div>
    </form>
  );
}

function Cell({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block bg-paper px-4 pt-3 pb-2.5 transition focus-within:bg-cream focus-within:ring-2 focus-within:ring-forest/30 focus-within:ring-inset">
      <span className="flex items-baseline justify-between gap-2 text-[0.7rem] font-bold tracking-wider text-muted uppercase">
        {label}
        {hint && <span className="font-semibold tracking-normal normal-case">{hint}</span>}
      </span>
      {children}
    </label>
  );
}
