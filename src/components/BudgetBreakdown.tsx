import { formatEuros } from "@/domain/format";
import type { BudgetEstimate } from "@/domain/types";
import { EstimateNotice } from "./EstimateNotice";

const PHASE_COLOR = { avant: "bg-forest", pendant: "bg-coral" } as const;

export function BudgetBreakdown({ estimate, travellers, days }: { estimate: BudgetEstimate; travellers: number; days: number }) {
  const max = Math.max(...estimate.lines.map((l) => l.amount), 1);
  const total = Math.max(estimate.total, 1);
  return (
    <div className="space-y-6">
      <dl className="grid gap-3 sm:grid-cols-3">
        <Stat label="Budget total" value={formatEuros(estimate.total)} strong />
        <Stat label={travellers > 1 ? `Par personne, à ${travellers}` : "Par personne"} value={formatEuros(estimate.perPerson)} />
        <Stat label={`Par jour, sur ${days} jours`} value={formatEuros(estimate.perDay)} />
      </dl>

      <div className="space-y-2">
        <div className="flex h-3 overflow-hidden rounded-full bg-sage" aria-hidden>
          {estimate.lines.filter((l) => l.amount > 0).map((l) => (
            <span key={l.category} title={`${l.label} : ${formatEuros(l.amount)}`} className={`${PHASE_COLOR[l.phase]} border-r-2 border-paper last:border-0`} style={{ width: `${(l.amount / total) * 100}%` }} />
          ))}
        </div>
        <p className="flex gap-4 text-xs font-semibold text-muted">
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-forest" />Avant le départ, {formatEuros(estimate.beforeTrip)}</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-coral" />Sur place, {formatEuros(estimate.duringTrip)}</span>
        </p>
      </div>

      <table className="w-full text-sm">
        <caption className="sr-only">Répartition des dépenses</caption>
        <tbody>
          {estimate.lines.map((l) => (
            <tr key={l.category} className="border-b border-line last:border-0">
              <th scope="row" className="py-3 pr-3 text-left font-semibold">
                {l.label}
                <span className="ml-2 text-xs font-medium text-muted">{l.phase === "avant" ? "avant le départ" : "sur place"}</span>
              </th>
              <td className="hidden w-2/5 py-3 sm:table-cell" aria-hidden>
                <div className="h-2 rounded-full bg-sage/60">
                  <div className={`h-2 rounded-full ${PHASE_COLOR[l.phase]} transition-[width] duration-500 ease-[var(--ease-out-soft)]`} style={{ width: `${(l.amount / max) * 100}%` }} />
                </div>
              </td>
              <td className="py-3 pl-3 text-right font-bold tabular-nums">{formatEuros(l.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <EstimateNotice estimate={estimate} />
    </div>
  );
}

function Stat({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`rounded-2xl p-4 ${strong ? "bg-forest text-cream" : "bg-sage/70 text-forest"}`}>
      <dt className={`text-[0.7rem] font-bold tracking-wider uppercase ${strong ? "text-sage" : "text-muted"}`}>{label}</dt>
      <dd className={`figure mt-1 ${strong ? "text-3xl" : "text-2xl"}`}>{value}</dd>
    </div>
  );
}
