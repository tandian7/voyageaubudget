import type { Destination, Estimate } from "@/domain/types";

/** Source, date et fiabilité de chaque coût de référence (obligation d'attribution CC BY incluse). */
export function SourcesList({ destination }: { destination: Destination }) {
  const c = destination.costs;
  const rows: [string, Estimate][] = [
    ["Vols (départ Paris)", c.flight.paris],
    ["Hébergement (standard)", c.accommodationPerNight.standard],
    ["Repas (standard)", c.mealsPerDay.standard],
    ["Transport local", c.localTransportPerDay],
    ["Activités", c.activitiesPerDay],
    ["Excursions", c.excursion],
    ["Formalités", c.formalities],
  ];
  return (
    <div className="rounded-[var(--radius-card)] border border-dashed border-ink/20 p-5 text-sm sm:p-6">
      <h2 className="mb-1 text-2xl">Sources des estimations</h2>
      <p className="mb-4 text-xs text-muted">Chaque coût de référence, avec son origine, sa date et sa fiabilité.</p>
      <ul className="divide-y divide-line">
        {rows.map(([label, e]) => (
          <li key={label} className="grid gap-1 py-2.5 sm:grid-cols-[12rem_1fr]">
            <span className="font-bold text-forest">{label}</span>
            <span>
              {e.source}
              <span className="block text-xs text-muted">
                Mise à jour le {new Date(e.updatedAt).toLocaleDateString("fr-FR")}, fiabilité {e.reliability}.
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
