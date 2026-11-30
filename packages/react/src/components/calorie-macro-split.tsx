"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MacroSplit {
  /** e.g. "Protein". */
  label: string;
  grams: number;
}

export interface CalorieMacroSplitProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  calories?: number;
  /** Calorie target, for context. */
  targetCalories?: number;
  macros?: MacroSplit[];
}

/** Calorie macro split: total calories with a stacked protein / carbs / fat bar. */
export const CalorieMacroSplit = React.forwardRef<HTMLDivElement, CalorieMacroSplitProps>(function CalorieMacroSplit(
  { className, calories, targetCalories, macros = [], ...props }, ref
) {
  const total = Math.max(1, macros.reduce((s, m) => s + m.grams, 0));
  const tones = ["bg-primary", "bg-success", "bg-warning"];
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">
          {calories != null && <span className="tabular-nums">{calories.toLocaleString()} kcal</span>}
        </p>
        {targetCalories != null && <p className="text-xs tabular-nums text-muted-foreground">of {targetCalories.toLocaleString()} target</p>}
      </div>
      <div role="img" aria-label={macros.map((m) => `${m.label} ${m.grams} g`).join(", ")} className="mt-2.5 flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full">
        {macros.map((m, i) => (
          <div
            key={m.label}
            aria-hidden="true"
            style={{ width: `${(m.grams / total) * 100}%` }}
            className={cn("h-full transition-[width] duration-300 ease-out motion-reduce:transition-none", tones[i % tones.length])}
          />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {macros.map((m, i) => (
          <p key={m.label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span aria-hidden="true" className={cn("size-2 rounded-full", tones[i % tones.length])} />
            {m.label} <span className="font-medium tabular-nums text-foreground">{m.grams} g</span>
          </p>
        ))}
      </div>
    </div>
  );
});
