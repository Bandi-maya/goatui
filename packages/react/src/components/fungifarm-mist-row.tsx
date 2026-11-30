"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FungifarmMistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Mist cycles done. */
  done: number;
  /** Mist cycles planned. */
  planned: number;
}


/** A mist cycles row. A ring that fills in step with the cycles done and the count in the middle, and a line in words (Mist 6 of 8 cycles done, or Mist all 8 cycles done). Counts are props from the desk, nothing is advised. */
const FungifarmMistRow = React.forwardRef<HTMLDivElement, FungifarmMistRowProps>(({ done, planned, className, ...props }, ref) => {
  const d = Math.min(done, planned);
  const r = 16;
  const len = 2 * Math.PI * r;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 flex items-center gap-3 border-border", className)} {...props}>
      <div aria-hidden className="relative h-12 w-12 shrink-0 text-foreground"><svg viewBox="0 0 40 40" className="h-12 w-12 -rotate-90" fill="none" strokeWidth="5"><circle cx="20" cy="20" r={r} className="stroke-border" strokeDasharray="2 3" /><circle cx="20" cy="20" r={r} className="stroke-foreground" strokeDasharray={`${planned > 0 ? (d / planned) * len : 0} ${len}`} /></svg><span className="absolute inset-0 flex items-center justify-center text-xs font-bold tabular-nums">{d}</span></div>
      <p role="status" className="text-xs font-semibold text-foreground">{d >= planned ? `Mist all ${planned} cycles done` : `Mist ${d} of ${planned} cycles done`}</p>
    </div>
  );
});
FungifarmMistRow.displayName = "FungifarmMistRow";

export { FungifarmMistRow };
