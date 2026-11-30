"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatshopRangesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hats in the shop by range. */
  ranges: HatshopRange[];
}

export interface HatshopRange {
  id: string;
  /** Range as written. */
  label: string;
  /** Hats in the range. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A hat ranges row. One line for each range with a row of small squares, one for every two hats, and the count at the right, and a line in words (Ranges Spring 12, Summer 9, 21 hats). Counts are props from the desk, nothing is advised. */
const HatshopRangesRow = React.forwardRef<HTMLDivElement, HatshopRangesRowProps>(({ ranges, className, ...props }, ref) => {
  const total = ranges.reduce((a, r) => a + r.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{ranges.map((r) => (<li key={r.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-16 shrink-0">{r.label}</span><span className="flex flex-1 flex-wrap gap-0.5">{Array.from({ length: Math.ceil(r.count / 2) }, (_, i) => (<span key={i} className="h-2.5 w-2.5 rounded-md bg-foreground" />))}</span><span className="w-6 text-right tabular-nums">{r.count}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Ranges ${ranges.map((r) => `${r.label} ${r.count}`).join(", ")}, ${plural(total, "hat")}`}</p>
    </div>
  );
});
HatshopRangesRow.displayName = "HatshopRangesRow";

export { HatshopRangesRow };
