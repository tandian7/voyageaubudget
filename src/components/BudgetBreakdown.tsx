import { formatEuros } from "@/domain/format";
import type { BudgetEstimate } from "@/domain/types";

const RELIABILITY_LABEL = { faible: "faible", moyenne: "moyenne", bonne: "bonne" } as const;

export function BudgetBreakdown({ estimate, travellers, days }: { estimate: BudgetEstimate; travellers: number; days: number }) {
  const max = Math.max(...estimate.lines.map((l) => l.amount), 1);
  return (
    <div className="space-y-5">
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Budget total" value={formatEuros(estimate.total)} strong />
        <Stat label={`Par personne (${travellers})`} value={formatEuros(estimate.perPerson)} />
        <Stat label={`Par jour (${days} j)`} value={formatEuros(estimate.perDay)} />
        <Stat label="Avant / pendant" value={`${formatEuros(estimate.beforeTrip)} / ${formatEuros(estimate.duringTrip)}`} />
      </dl>
      <table className="w-full text-sm">
        <caption className="sr-only">Répartition des dépenses</caption>
        <tbody>
          {estimate.lines.map((l) => (
            <tr key={l.category} className="border-b border-stone-100 last:border-0">
              <th scope="row" className="py-2 pr-3 text-left font-normal">
                {l.label}
                <span className="ml-2 text-xs text-stone-400">{l.phase === "avant" ? "avant le départ" : "sur place"}</span>
              </th>
              <td className="hidden w-1/3 py-2 sm:table-cell" aria-hidden>
                <div className="h-2 rounded-full bg-brand-500" style={{ width: `${(l.amount / max) * 100}%` }} />
              </td>
              <td className="py-2 pl-3 text-right font-medium tabular-nums">{formatEuros(l.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-stone-500">
        Fiabilité de l&apos;estimation : <strong>{RELIABILITY_LABEL[estimate.reliability]}</strong> · données mises à jour le{" "}
        {new Date(estimate.updatedAt).toLocaleDateString("fr-FR")}. Estimation indicative, hors tarifs réellement disponibles.
      </p>
    </div>
  );
}

function Stat({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`rounded-xl p-3 ${strong ? "bg-brand-600 text-white" : "bg-stone-100"}`}>
      <dt className={`text-xs ${strong ? "text-brand-100" : "text-stone-500"}`}>{label}</dt>
      <dd className="text-lg font-bold tabular-nums">{value}</dd>
    </div>
  );
}
