"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CandlemakerDyeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dye chips in the batch. */
  dyes: CandlemakerDye[];
}

export interface CandlemakerDye {
  id: string;
  /** Dye as written. */
  label: string;
  /** Grams in the batch. */
  grams: number;
}

/** A dye chips row. A chip for each dye with a drop shape, the name and the grams, and a line in words (Dyes 3, 14.5 g in all). Amounts are props from the desk, nothing is advised. */
const CandlemakerDyeRow = React.forwardRef<HTMLDivElement, CandlemakerDyeRowProps>(({ dyes, className, ...props }, ref) => {
  const total = dyes.reduce((a, d) => a + d.grams, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{dyes.map((d) => (<li key={d.id} className="flex items-center gap-1.5 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold tabular-nums text-foreground"><svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" /></svg><span>{d.label}</span><span>{`${d.grams.toFixed(1)} g`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{dyes.length === 0 ? "Dyes none in the batch" : `Dyes ${dyes.length}, ${total.toFixed(1)} g in all`}</p>
    </div>
  );
});
CandlemakerDyeRow.displayName = "CandlemakerDyeRow";

export { CandlemakerDyeRow };
