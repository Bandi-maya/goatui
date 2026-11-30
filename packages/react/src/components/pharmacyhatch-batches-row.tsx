"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PharmacyhatchBatchesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lots checked in. */
  checked: number;
  /** Lots received. */
  received: number;
}


/** A received batches row. A carton with a code bar for each lot received, solid with a tick for one checked in and an outline for one waiting, and a line in words (Batches 3 of 5 lots checked in). Counts are props from the counter, display only, nothing is advised. */
const PharmacyhatchBatchesRow = React.forwardRef<HTMLDivElement, PharmacyhatchBatchesRowProps>(({ checked, received, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(received, 20) }, (_, i) => (<li key={i} className={cn("flex h-9 w-9 flex-col items-center justify-center gap-0.5 rounded-md border-2 border-foreground", i < checked ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < checked ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}<span className="block h-0.5 w-5 bg-current" /><span className="block h-0.5 w-5 bg-current" /></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Batches ${checked} of ${received} lots checked in`}</p>
    </div>
  );
});
PharmacyhatchBatchesRow.displayName = "PharmacyhatchBatchesRow";

export { PharmacyhatchBatchesRow };
