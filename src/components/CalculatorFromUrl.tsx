"use client";

import { useSearchParams } from "next/navigation";
import type { Destination } from "@/domain/types";
import { parseTripQuery } from "@/lib/trip-query";
import { BudgetCalculator } from "./BudgetCalculator";

/** Préremplit le calculateur avec les critères de recherche présents dans l'URL. */
export function CalculatorFromUrl({ destination }: { destination: Destination }) {
  const searchParams = useSearchParams();
  const { origin, days, travellers, comfort } = parseTripQuery(Object.fromEntries(searchParams.entries()));
  return <BudgetCalculator key={searchParams.toString()} destination={destination} initial={{ origin, days, travellers, comfort }} />;
}
