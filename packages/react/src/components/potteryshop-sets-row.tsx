"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PotteryshopSetsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sets with the pieces in hand against the pieces in the set. */
  sets: PotteryshopSet[];
}

export interface PotteryshopSet {
  id: string;
  /** Set as written, such as Dinner set. */
  label: string;
  /** Pieces in hand. */
  have: number;
  /** Pieces in the full set. */
  of: number;
}

/** A matched sets row. A line for each set with a cell for each piece, solid when in hand, and the word complete or short beside it, and a line in words (Sets 1 of 2 complete). Counts are props from the counter, display only, nothing is advised. */
const PotteryshopSetsRow = React.forwardRef<HTMLDivElement, PotteryshopSetsRowProps>(({ sets, className, ...props }, ref) => {
  const n = sets.filter((s) => s.have >= s.of).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{sets.map((s) => (<li key={s.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-20 shrink-0 truncate">{s.label}</span><span className="flex flex-1 flex-wrap gap-1">{Array.from({ length: Math.min(s.of, 12) }, (_, i) => (<span key={i} className={cn("block h-4 w-4 rounded-full border-2 border-foreground", i < s.have ? "bg-foreground" : "bg-card")} />))}</span><span className="shrink-0">{s.have >= s.of ? "complete" : `short ${s.of - s.have}`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sets.length === 0 ? "Sets none listed" : `Sets ${n} of ${sets.length} complete`}</p>
    </div>
  );
});
PotteryshopSetsRow.displayName = "PotteryshopSetsRow";

export { PotteryshopSetsRow };
