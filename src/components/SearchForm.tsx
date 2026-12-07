import type { SearchCriteria } from "@/domain/search";
import { BASE_PATH } from "@/lib/site";
import { COMFORTS, DEFAULT_CRITERIA, LIMITS, MONTHS, ORIGINS, TRIP_TYPES } from "@/lib/trip-query";

export interface DestinationOption {
  slug: string;
  name: string;
}

/**
 * Formulaire GET : fonctionne sans JavaScript et produit des URL partageables.
 * Seul le budget est visible ; les autres critères restent dans « Plus de critères »
 * avec des valeurs par défaut, et sont toujours envoyés avec le formulaire.
 * Le bouton « Une idée de voyage » ajoute `idee=1` : la page de résultats tire
 * alors une destination au hasard parmi celles qui tiennent dans le budget.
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
    initial.days !== DEFAULT_CRITERIA.days ||
    initial.travellers !== DEFAULT_CRITERIA.travellers ||
    initial.origin !== DEFAULT_CRITERIA.origin ||
    initial.comfort !== DEFAULT_CRITERIA.comfort ||
    !!initial.tripType ||
    !!initial.month ||
    !!selectedDestination;

  return (
    <form action={`${BASE_PATH}/recherche/`} method="get" role="search" aria-label="Trouver une destination selon votre budget">
      <div className="flex flex-col gap-2 rounded-[1.75rem] bg-paper p-2 shadow-[0_30px_60px_-40px_rgb(23_63_53/0.55)] ring-1 ring-line sm:flex-row sm:items-center">
        <label className="block flex-1 rounded-[1.25rem] px-4 pt-2.5 pb-2 transition focus-within:bg-cream focus-within:ring-2 focus-within:ring-forest/30 focus-within:ring-inset">
          <span className="text-[0.7rem] font-bold tracking-wider text-muted uppercase">Votre budget</span>
          <span className="flex items-baseline gap-1.5">
            <input
              name="budget"
              type="number"
              inputMode="numeric"
              min={LIMITS.budget.min}
              max={LIMITS.budget.max}
              step={50}
              defaultValue={initial.budget}
              required
              aria-describedby="budget-unite"
              className="cell-input figure w-[5ch] min-w-[3ch] text-4xl [appearance:textfield] [field-sizing:content] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <span id="budget-unite" className="figure text-2xl text-muted">€</span>
          </span>
        </label>
        {/* Le premier bouton du formulaire est celui de la touche Entrée : la recherche classique. */}
        <button type="submit" className="btn-primary px-6 py-4 text-base sm:order-last">
          Trouver mes destinations
        </button>
        <button type="submit" name="idee" value="1" className="btn-ghost px-5 py-4 text-base">
          Une idée de voyage
        </button>
      </div>

      <details className="group mt-3 px-1" open={refined}>
        <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full px-3 py-2 text-sm font-bold text-forest transition hover:bg-sage/60 [&::-webkit-details-marker]:hidden">
          <span aria-hidden className="grid size-5 place-items-center rounded-full bg-sage text-xs transition group-open:rotate-45">+</span>
          Plus de critères
          <span className="hidden font-medium text-muted sm:inline">
            {initial.days} jours, {initial.travellers} voyageur{initial.travellers > 1 ? "s" : ""}, départ de {ORIGINS[initial.origin]}
          </span>
        </summary>
        <div className="grid gap-3 px-1 pt-3 pb-1 sm:grid-cols-2 lg:grid-cols-4">
          <label className="field-label">
            Durée en jours
            <input name="jours" type="number" inputMode="numeric" min={LIMITS.days.min} max={LIMITS.days.max} defaultValue={initial.days} required className="field" />
          </label>
          <label className="field-label">
            Voyageurs
            <input name="voyageurs" type="number" inputMode="numeric" min={LIMITS.travellers.min} max={LIMITS.travellers.max} defaultValue={initial.travellers} required className="field" />
          </label>
          <label className="field-label">
            Départ
            <select name="depart" defaultValue={initial.origin} className="field">
              {Object.entries(ORIGINS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          <label className="field-label">
            Destination souhaitée
            <select name="destination" defaultValue={selectedDestination ?? ""} className="field">
              <option value="">Toutes les destinations</option>
              {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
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
    </form>
  );
}
