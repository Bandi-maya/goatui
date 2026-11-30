"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarlandSwap {
  id: string;
  /** Flower the couple asked for. */
  wanted: string;
  /** Flower used instead, left out when none. */
  offered?: string;
}

export interface GarlandSwapRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Flowers asked for with any swap. */
  swaps: GarlandSwap[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A flower swaps row. Each flower asked for, with As ordered and a tick or Swapped for the other flower in words and a dashed outline, and a line counting them (1 of 3 flowers swapped). Swaps are props from the florist, nothing is advised. */
const GarlandSwapRow = React.forwardRef<HTMLDivElement, GarlandSwapRowProps>(({ swaps, className, ...props }, ref) => {
  const n = swaps.filter((s) => s.offered).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {swaps.map((s) => <li key={s.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", s.offered ? "border-dashed border-border" : "border-foreground")}><span className="text-sm font-semibold">{s.wanted}</span><span className="inline-flex items-center gap-1 font-semibold">{s.offered ? `Swapped for ${s.offered}` : <><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>As ordered</>}</span></li>)}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {plural(swaps.length, "flower")} swapped</p>
    </div>
  );
});
GarlandSwapRow.displayName = "GarlandSwapRow";

export { GarlandSwapRow };
