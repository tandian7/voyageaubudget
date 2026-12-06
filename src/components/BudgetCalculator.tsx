"use client";

import { useState } from "react";
import { estimateTripBudget } from "@/domain/budget";
import type { Destination, TripParams } from "@/domain/types";
import { COMFORTS, ORIGINS } from "@/lib/trip-query";
import { BudgetBreakdown } from "./BudgetBreakdown";

const field = "mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2";

export function BudgetCalculator({ destination, initial }: { destination: Destination; initial: TripParams }) {
  const [params, setParams] = useState<TripParams>(initial);
  const set = <K extends keyof TripParams>(key: K, value: TripParams[K]) => setParams((p) => ({ ...p, [key]: value }));
  const clamp = (v: string, min: number, max: number) => Math.min(Math.max(Number.parseInt(v, 10) || min, min), max);
  const estimate = estimateTripBudget(destination, params);

  return (
    <div className="space-y-5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
      <div className="grid gap-3 sm:grid-cols-4">
        <label className="text-sm font-medium">
          Départ
          <select className={field} value={params.origin} onChange={(e) => set("origin", e.target.value as TripParams["origin"])}>
            {Object.entries(ORIGINS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">
          Durée (jours)
          <input className={field} type="number" min={2} max={30} value={params.days} onChange={(e) => set("days", clamp(e.target.value, 2, 30))} />
        </label>
        <label className="text-sm font-medium">
          Voyageurs
          <input className={field} type="number" min={1} max={8} value={params.travellers} onChange={(e) => set("travellers", clamp(e.target.value, 1, 8))} />
        </label>
        <label className="text-sm font-medium">
          Confort
          <select className={field} value={params.comfort} onChange={(e) => set("comfort", e.target.value as TripParams["comfort"])}>
            {Object.entries(COMFORTS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
      </div>
      <BudgetBreakdown estimate={estimate} travellers={params.travellers} days={params.days} />
    </div>
  );
}
