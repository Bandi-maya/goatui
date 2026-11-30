"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GearItem {
  /** Item name. */
  label: string;
  /** Weight in grams. */
  grams: number;
}

export interface GearWeightTotalTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Items in the pack. */
  items: GearItem[];
  /** Weight limit in grams. */
  limitGrams: number;
}

const kg = (g: number) => `${(g / 1000).toFixed(1)} kg`;

/** A gear weight total tile. The total in large type, a bar against the limit, the heaviest item named, and a state in words: Under the limit by 1.2 kg, Close to the limit (90 percent, warning) or Over the limit by 0.8 kg (destructive). */
const GearWeightTotalTile = React.forwardRef<HTMLDivElement, GearWeightTotalTileProps>(({ items, limitGrams, className, ...props }, ref) => {
  const total = items.reduce((a, i) => a + i.grams, 0);
  const over = total > limitGrams, close = !over && total >= limitGrams * 0.9;
  const heavy = items.reduce<GearItem | null>((a, i) => (a === null || i.grams > a.grams ? i : a), null);
  const pct = Math.min(100, Math.round((total / Math.max(1, limitGrams)) * 100));
  const word = over ? `Over the limit by ${kg(total - limitGrams)}` : close ? "Close to the limit" : `Under the limit by ${kg(limitGrams - total)}`;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", over ? "border-destructive" : close ? "border-warning" : "border-success", className)} {...props}>
      <p className="text-xs text-muted-foreground">Pack weight, {items.length} {items.length === 1 ? "item" : "items"}</p>
      <p className="text-4xl font-bold tabular-nums text-foreground">{kg(total)}</p>
      <div role="progressbar" aria-label="Weight against the limit" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="mt-3 h-2.5 overflow-hidden rounded-md bg-muted"><div className={cn("h-full rounded-md transition-[width] duration-200 ease-out", over ? "bg-destructive" : close ? "bg-warning" : "bg-success")} style={{ width: `${pct}%` }} /></div>
      <p className="mt-1.5 text-xs text-foreground">Limit {kg(limitGrams)}</p>
      <p role="status" className="text-xs font-semibold text-foreground">{word}</p>
      {heavy && <p className="mt-1 text-xs text-muted-foreground">Heaviest: {heavy.label}, {kg(heavy.grams)}</p>}
    </div>
  );
});
GearWeightTotalTile.displayName = "GearWeightTotalTile";

export { GearWeightTotalTile };
