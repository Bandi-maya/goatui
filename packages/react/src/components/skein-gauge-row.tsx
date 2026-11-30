"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkeinGaugeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stitches counted over 10 cm in the swatch. */
  measured: number;
  /** Stitches over 10 cm the pattern lists. */
  listed: number;
  /** Stitches either way the shop counts as matching. */
  tolerance?: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A gauge row. Two rows of cells, one for the stitches counted and one for those the pattern lists, and the gap in words (22 stitches over 10 cm, pattern lists 20, 2 over, or matches, or 1 under). The frame turns to the warning token outside the tolerance, which defaults to 0. Counts are props from the swatch, nothing is advised. */
const SkeinGaugeRow = React.forwardRef<HTMLDivElement, SkeinGaugeRowProps>(({ measured, listed, tolerance = 0, className, ...props }, ref) => {
  const d = measured - listed;
  const ok = Math.abs(d) <= tolerance;
  const cells = (n: number, solid: boolean) => Array.from({ length: Math.min(40, Math.max(0, n)) }, (_, i) => <span key={i} className={cn("block h-3 w-1.5 rounded-md border-2 border-foreground", solid ? "bg-foreground" : "bg-card")} />);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[ok ? "plain" : "warning"], className)} {...props}>
      <div aria-hidden className="flex flex-col gap-1"><div className="flex flex-wrap gap-0.5">{cells(measured, true)}</div><div className="flex flex-wrap gap-0.5">{cells(listed, false)}</div></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{`${measured} stitches over 10 cm, pattern lists ${listed}, ${d === 0 ? "matches" : `${Math.abs(d)} ${d > 0 ? "over" : "under"}`}`}</p>
    </div>
  );
});
SkeinGaugeRow.displayName = "SkeinGaugeRow";

export { SkeinGaugeRow };
