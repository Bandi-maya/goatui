"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ServingNutrient { id: string; label: string; /** Grams per serving. */ grams: number; /** Percent of the daily target. */ percent: number }

export interface PerServingMiniBarsProps extends React.HTMLAttributes<HTMLDivElement> {
  kcal: number;
  nutrients: readonly ServingNutrient[];
  servingLabel?: string;
}

/** Nutrition per serving in a small block. Calories on the left, and one tall mini bar for each nutrient with its grams and percent of the daily target written under it, so no value depends on bar height alone. */
const PerServingMiniBars = React.forwardRef<HTMLDivElement, PerServingMiniBarsProps>(({ kcal, nutrients, servingLabel = "Per serving", className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-stretch gap-3 rounded-md border border-border bg-card p-3", className)} {...props}>
    <div className="flex shrink-0 flex-col justify-center border-r border-border pr-3"><p className="text-xs text-muted-foreground">{servingLabel}</p><p className="text-3xl font-semibold tabular-nums text-foreground">{kcal}</p><p className="text-xs text-muted-foreground">kcal</p></div>
    <ul className="grid min-w-0 flex-1 gap-2" style={{ gridTemplateColumns: `repeat(${Math.max(nutrients.length, 1)}, minmax(0, 1fr))` }}>
      {nutrients.map((n) => (
        <li key={n.id} className="flex flex-col items-center gap-1" aria-label={`${n.label}: ${n.grams} grams, ${n.percent} percent of daily target`}>
          <span aria-hidden className="flex h-12 w-4 items-end rounded-sm border border-foreground"><span className="w-full bg-foreground" style={{ height: `${Math.min(100, n.percent)}%` }} /></span>
          <span aria-hidden className="text-xs font-semibold tabular-nums text-foreground">{n.grams} g</span>
          <span aria-hidden className="text-xs text-muted-foreground">{n.label}</span>
          <span aria-hidden className="text-xs tabular-nums text-muted-foreground">{n.percent}%</span>
        </li>
      ))}
    </ul>
  </div>
));
PerServingMiniBars.displayName = "PerServingMiniBars";

export { PerServingMiniBars };
