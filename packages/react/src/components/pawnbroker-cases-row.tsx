"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawnbrokerCasesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Display cases with their slots. */
  cases: PawnbrokerCase[];
}

export interface PawnbrokerCase {
  id: string;
  /** Case as written. */
  label: string;
  /** Slots in the case. */
  slots: number;
  /** Slots with a piece in them. */
  filled: number;
}

/** A display cases row. A line for each case with a small square for every slot, solid when filled and empty when not, and a line in words (Cases 3, 17 of 24 slots filled). Slot counts are props from the desk, nothing is advised. */
const PawnbrokerCasesRow = React.forwardRef<HTMLDivElement, PawnbrokerCasesRowProps>(({ cases, className, ...props }, ref) => {
  const slots = cases.reduce((a, c) => a + c.slots, 0);
  const filled = cases.reduce((a, c) => a + Math.min(c.filled, c.slots), 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{cases.map((c) => (<li key={c.id} className="flex items-center gap-2"><span className="w-14 shrink-0">{c.label}</span><span className="flex flex-1 flex-wrap gap-1">{Array.from({ length: Math.min(c.slots, 16) }, (_, i) => (<span key={i} className={cn("h-3.5 w-3.5 rounded-md border-2 border-foreground", i < c.filled ? "bg-foreground" : "bg-card")} />))}</span><span className="shrink-0">{`${Math.min(c.filled, c.slots)}/${c.slots}`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{cases.length === 0 ? "Cases none listed" : `Cases ${cases.length}, ${filled} of ${slots} slots filled`}</p>
    </div>
  );
});
PawnbrokerCasesRow.displayName = "PawnbrokerCasesRow";

export { PawnbrokerCasesRow };
