import type { BudgetEstimate } from "@/domain/types";

/** Mention obligatoire à côté de tout montant : précision et date de mise à jour. */
export function EstimateNotice({ estimate, className = "" }: { estimate: Pick<BudgetEstimate, "reliability" | "updatedAt">; className?: string }) {
  return (
    <p className={`mt-1 text-xs text-muted ${className}`}>
      Estimation indicative de fiabilité {estimate.reliability}, mise à jour le{" "}
      {new Date(estimate.updatedAt).toLocaleDateString("fr-FR")}.
    </p>
  );
}
