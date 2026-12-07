import type { Feasibility } from "@/domain/types";

const STYLES: Record<Feasibility, [string, string, string]> = {
  compatible: ["Compatible", "bg-sage text-forest", "bg-forest"],
  serre: ["Budget serré", "bg-sun-tint text-sun-ink", "bg-sun-ink"],
  depassement: ["Dépassement", "bg-coral-tint text-coral-deep", "bg-coral-deep"],
};

export function FeasibilityBadge({ feasibility }: { feasibility: Feasibility }) {
  const [text, style, dot] = STYLES[feasibility];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${style}`}>
      <span aria-hidden className={`size-1.5 rounded-full ${dot}`} />
      {text}
    </span>
  );
}
