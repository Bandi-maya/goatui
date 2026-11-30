"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrumbWeightRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Loaf as written. */
  loaf: string;
  /** Stated weight in grams. */
  stated: number;
  /** Weighed weight in grams. */
  actual: number;
  /** Tolerance in grams either side, as the bakery states it. */
  tolerance: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A loaf weight row. A scale from the stated weight minus twice the tolerance to plus twice, with a dashed band for the tolerance and a solid marker for the weighed loaf, and a line in words (812 g, 12 g over the stated 800 g, within 20 g, or 835 g, past the 20 g tolerance). The frame turns to the warning token outside the tolerance. Weights are props, nothing is weighed here. */
const CrumbWeightRow = React.forwardRef<HTMLDivElement, CrumbWeightRowProps>(({ loaf, stated, actual, tolerance, className, ...props }, ref) => {
  const diff = actual - stated;
  const out = Math.abs(diff) > tolerance;
  const span = Math.max(1, tolerance * 4);
  const pos = (g: number) => Math.min(100, Math.max(0, ((g - (stated - tolerance * 2)) / span) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[out ? "warning" : "plain"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{loaf}</p>
      <div aria-hidden className="relative mt-2 h-4 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute top-0 h-full border-2 border-dashed border-foreground" style={{ left: `${pos(stated - tolerance)}%`, width: `${pos(stated + tolerance) - pos(stated - tolerance)}%` }} /><span className="absolute -top-1 h-6 w-1.5 rounded-md bg-foreground" style={{ left: `calc(${pos(actual)}% - 3px)` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{out ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{out ? `${actual} g, past the ${tolerance} g tolerance of the stated ${stated} g` : diff === 0 ? `${actual} g, as stated` : `${actual} g, ${Math.abs(diff)} g ${diff > 0 ? "over" : "under"} the stated ${stated} g, within ${tolerance} g`}</p>
    </div>
  );
});
CrumbWeightRow.displayName = "CrumbWeightRow";

export { CrumbWeightRow };
