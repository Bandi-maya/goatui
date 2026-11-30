"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CakeTierPortions {
  name: string;
  portions: number;
}

export interface PortionCutGuideRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  tiers?: CakeTierPortions[];
  slice?: string;
}

/** Portion cut guide row: how many servings each tier gives and the slice size to cut. */
export const PortionCutGuideRow = React.forwardRef<HTMLDivElement, PortionCutGuideRowProps>(function PortionCutGuideRow(
  { className, tiers = [{ name: "Bottom tier, 10 inch", portions: 30 }, { name: "Top tier, 6 inch", portions: 12 }], slice = "Slices about 2 inch by 1 inch", ...props }, ref
) {
  const total = tiers.reduce((a, t) => a + t.portions, 0);
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <ul className="m-0 list-none space-y-1 p-0">
        {tiers.map((t) => (
          <li key={t.name} className="flex items-baseline justify-between gap-3 text-sm">
            <span className="min-w-0 break-words text-foreground">{t.name}</span>
            <span className="shrink-0 tabular-nums text-muted-foreground">{t.portions} portions</span>
          </li>
        ))}
      </ul>
      <div className="mt-1.5 flex items-baseline justify-between gap-3 border-t border-border pt-1.5">
        <span className="min-w-0 break-words text-xs text-muted-foreground">{slice}</span>
        <span className="shrink-0 text-sm font-bold tabular-nums text-foreground">{total} total</span>
      </div>
    </div>
  );
});
