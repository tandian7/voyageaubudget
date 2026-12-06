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
    <div className="rounded-xl bg-white p-4 text-sm ring-1 ring-stone-200">
      <h2 className="mb-2 text-base font-semibold">Sources des estimations</h2>
      <ul className="space-y-1.5">
        {rows.map(([label, e]) => (
          <li key={label}>
            <span className="font-medium">{label} :</span> {e.source}
            <span className="text-stone-500">
              {" "}· {new Date(e.updatedAt).toLocaleDateString("fr-FR")} · fiabilité {e.reliability}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
