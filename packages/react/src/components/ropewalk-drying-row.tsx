"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RopewalkDryingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Batches drying. */
  batches: RopewalkBatch[];
}

export interface RopewalkBatch {
  id: string;
  /** Batch as written. */
  label: string;
  /** Day of drying. */
  day: number;
  /** Days set for drying, set by the parent. */
  days: number;
}

/** A drying days row. A line for each batch with a cell for each day set, solid for the days gone, and the day over the days written beside it, and a line in words (Drying 2 batches, 1 past its days). Days are props from the yard, display only, nothing is advised. */
const RopewalkDryingRow = React.forwardRef<HTMLDivElement, RopewalkDryingRowProps>(({ batches, className, ...props }, ref) => {
  const past = batches.filter((b) => b.day > b.days).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", past > 0 ? "border-warning" : "border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{batches.map((b) => (<li key={b.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-14 shrink-0 truncate">{b.label}</span><span className="flex flex-1 flex-wrap gap-0.5">{Array.from({ length: Math.min(b.days, 14) }, (_, i) => (<span key={i} className={cn("block h-4 w-3 rounded-sm border-2 border-foreground", i < b.day ? "bg-foreground" : "bg-card")} />))}</span><span className="shrink-0">{b.day > b.days ? `day ${b.day}, past` : `day ${b.day} of ${b.days}`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{batches.length === 0 ? "Drying none listed" : `Drying ${batches.length} ${batches.length === 1 ? "batch" : "batches"}, ${past} past its days`}</p>
    </div>
  );
});
RopewalkDryingRow.displayName = "RopewalkDryingRow";

export { RopewalkDryingRow };
