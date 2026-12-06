"use client";

import { useState } from "react";
import { estimateTripBudget } from "@/domain/budget";
import type { Destination, TripParams } from "@/domain/types";
import { COMFORTS, LIMITS, ORIGINS } from "@/lib/trip-query";
import { BudgetBreakdown } from "./BudgetBreakdown";

const field = "mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2";

export function BudgetCalculator({ destination, initial }: { destination: Destination; initial: TripParams }) {
  const [params, setParams] = useState<TripParams>(initial);
  const set = <K extends keyof TripParams>(key: K, value: TripParams[K]) => setParams((p) => ({ ...p, [key]: value }));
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
          <NumberInput value={params.days} {...LIMITS.days} onCommit={(n) => set("days", n)} />
        </label>
        <label className="text-sm font-medium">
          Voyageurs
          <NumberInput value={params.travellers} {...LIMITS.travellers} onCommit={(n) => set("travellers", n)} />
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

/**
 * Champ numérique qui laisse l'utilisateur taper librement : la valeur n'est
 * transmise que lorsqu'elle est valide, et le texte est normalisé à la sortie du champ.
 */
function NumberInput({ value, min, max, onCommit }: { value: number; min: number; max: number; onCommit: (n: number) => void }) {
  const [text, setText] = useState(String(value));
  const parse = (t: string) => Number.parseInt(t, 10);
  return (
    <input
      className={field}
      type="number"
      inputMode="numeric"
      min={min}
      max={max}
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        const n = parse(e.target.value);
        if (n >= min && n <= max) onCommit(n);
      }}
      onBlur={() => {
        const n = parse(text);
        const clamped = Number.isNaN(n) ? value : Math.min(Math.max(n, min), max);
        setText(String(clamped));
        onCommit(clamped);
      }}
    />
  );
}
