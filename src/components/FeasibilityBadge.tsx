import type { Feasibility } from "@/domain/types";

const STYLES: Record<Feasibility, [string, string]> = {
  compatible: ["Compatible", "bg-brand-100 text-brand-700"],
  serre: ["Budget serré", "bg-amber-100 text-amber-800"],
  depassement: ["Dépassement", "bg-rose-100 text-rose-700"],
};

export function FeasibilityBadge({ feasibility }: { feasibility: Feasibility }) {
  const [text, style] = STYLES[feasibility];
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${style}`}>{text}</span>;
}
