import type { SearchCriteria } from "@/domain/search";
import { BASE_PATH } from "@/lib/site";
import { COMFORTS, LIMITS, MONTHS, ORIGINS, TRIP_TYPES } from "@/lib/trip-query";

const field = "mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 focus:border-brand-500 focus:outline-none";
const label = "block text-sm font-medium text-stone-700";

/** Formulaire GET : fonctionne sans JavaScript et produit des URL partageables. */
export function SearchForm({ initial }: { initial: SearchCriteria }) {
  return (
    <form action={`${BASE_PATH}/recherche/`} method="get" className="grid gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 sm:grid-cols-2 lg:grid-cols-4">
      <label className={label}>
        Budget total (€)
        <input name="budget" type="number" min={LIMITS.budget.min} max={LIMITS.budget.max} step={50} defaultValue={initial.budget} required className={field} />
      </label>
      <label className={label}>
        Départ
        <select name="depart" defaultValue={initial.origin} className={field}>
          {Object.entries(ORIGINS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      <label className={label}>
        Durée (jours)
        <input name="jours" type="number" min={LIMITS.days.min} max={LIMITS.days.max} defaultValue={initial.days} required className={field} />
      </label>
      <label className={label}>
        Voyageurs
        <input name="voyageurs" type="number" min={LIMITS.travellers.min} max={LIMITS.travellers.max} defaultValue={initial.travellers} required className={field} />
      </label>
      <label className={label}>
        Confort
        <select name="confort" defaultValue={initial.comfort} className={field}>
          {Object.entries(COMFORTS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      <label className={label}>
        Type de voyage
        <select name="type" defaultValue={initial.tripType ?? ""} className={field}>
          <option value="">Tous</option>
          {Object.entries(TRIP_TYPES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      <label className={label}>
        Période
        <select name="mois" defaultValue={initial.month ?? ""} className={field}>
          <option value="">Indifférente</option>
          {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
        </select>
      </label>
      <div className="flex items-end">
        <button type="submit" className="w-full rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700">
          Trouver mes destinations
        </button>
      </div>
    </form>
  );
}
