"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CandlemakerLabelsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Candles with a label on. */
  labelled: number;
  /** Candles poured. */
  poured: number;
}


/** A candle labels row. A square for each candle up to twenty, ticked and solid when labelled and dashed when not, and a line in words (Labels 14 of 20 on). Counts are props from the desk, nothing is advised. */
const CandlemakerLabelsRow = React.forwardRef<HTMLDivElement, CandlemakerLabelsRowProps>(({ labelled, poured, className, ...props }, ref) => {
  const l = Math.min(labelled, poured);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(poured, 20) }, (_, i) => (<span key={i} className={cn("flex h-6 w-6 items-center justify-center rounded-md border-2", i < l ? "border-foreground bg-foreground text-background" : "border-dashed border-foreground text-foreground")}>{i < l ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{l >= poured ? `Labels all ${poured} on` : `Labels ${l} of ${poured} on`}</p>
    </div>
  );
});
CandlemakerLabelsRow.displayName = "CandlemakerLabelsRow";

export { CandlemakerLabelsRow };
