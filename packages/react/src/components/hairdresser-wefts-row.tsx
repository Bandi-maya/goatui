"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairdresserWeftsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wefts fitted so far. */
  fitted: number;
  /** Wefts in the set. */
  total: number;
}


/** An extension wefts row. A strand for each weft in the set, solid when fitted and an outline when not, and a line in words (Wefts 6 of 8 fitted). Counts are props from the desk, nothing is advised. */
const HairdresserWeftsRow = React.forwardRef<HTMLDivElement, HairdresserWeftsRowProps>(({ fitted, total, className, ...props }, ref) => {
  const n = Math.min(fitted, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap items-end gap-1.5">{Array.from({ length: Math.min(total, 20) }, (_, i) => (<svg key={i} viewBox="0 0 12 32" className="h-8 w-3" fill={i < n ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"><path d="M3 2h6l1 28H2z" className="text-foreground" /></svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{total > 0 && n >= total ? `Wefts all ${total} fitted` : `Wefts ${n} of ${total} fitted`}</p>
    </div>
  );
});
HairdresserWeftsRow.displayName = "HairdresserWeftsRow";

export { HairdresserWeftsRow };
