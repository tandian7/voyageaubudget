import type { BudgetEstimate } from "@/domain/types";

/** Mention obligatoire à côté de tout montant : précision et date de mise à jour. */
export function EstimateNotice({ estimate }: { estimate: Pick<BudgetEstimate, "reliability" | "updatedAt"> }) {
  return (
    <p className="mt-1 text-xs text-stone-500">
      Estimation indicative · fiabilité {estimate.reliability} · mise à jour le{" "}
      {new Date(estimate.updatedAt).toLocaleDateString("fr-FR")}
    </p>
  );
}
