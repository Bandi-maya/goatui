"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GolfstarterHolesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Holes played so far. */
  played: number;
  /** Holes in the round. */
  holes?: number;
}


/** A holes played row. Two rows of numbered cells, one for each hole, filled up to the holes played, and a line in words (Hole 12 of 18 played, 6 to go, or All 18 holes played). Holes default to eighteen. Counts are props from the hut, nothing is advised. */
const GolfstarterHolesRow = React.forwardRef<HTMLDivElement, GolfstarterHolesRowProps>(({ played, holes = 18, className, ...props }, ref) => {
  const p = Math.min(played, holes);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="grid grid-cols-9 gap-1">{Array.from({ length: holes }, (_, i) => (<span key={i} className={cn("inline-flex h-6 items-center justify-center rounded-md border-2 border-foreground text-xs font-bold", i < p ? "bg-foreground text-card" : "border-dashed text-foreground")}>{i + 1}</span>))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{p >= holes ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{p >= holes ? `All ${holes} holes played` : `${p} of ${holes} holes played, ${holes - p} to go`}</p>
    </div>
  );
});
GolfstarterHolesRow.displayName = "GolfstarterHolesRow";

export { GolfstarterHolesRow };
