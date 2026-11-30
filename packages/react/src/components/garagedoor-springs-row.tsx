"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GaragedoorSpringsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Springs listed with their rating. */
  springs: GaragedoorSpring[];
}

export interface GaragedoorSpring {
  id: string;
  /** Spring as written. */
  label: string;
  /** Rated cycles. */
  cycles: number;
}

/** A spring ratings row. A coil shape and a cell for each spring with its rated cycles, and a line in words (Springs 2, lowest rating 10000 cycles). Ratings are props from the desk, nothing is advised. */
const GaragedoorSpringsRow = React.forwardRef<HTMLDivElement, GaragedoorSpringsRowProps>(({ springs, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{springs.map((s) => (<li key={s.id} className="flex items-center gap-2 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold tabular-nums text-foreground"><svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8c3-4 5 4 8 0s5 4 8 0M3 16c3-4 5 4 8 0s5 4 8 0" /></svg><span className="flex flex-col"><span>{s.label}</span><span>{`${s.cycles} cycles`}</span></span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{springs.length === 0 ? "Springs none listed" : `Springs ${springs.length}, lowest rating ${Math.min(...springs.map((s) => s.cycles))} cycles`}</p>
    </div>
  );
});
GaragedoorSpringsRow.displayName = "GaragedoorSpringsRow";

export { GaragedoorSpringsRow };
