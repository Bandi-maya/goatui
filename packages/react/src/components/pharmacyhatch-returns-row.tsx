"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PharmacyhatchReturnsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Returns entries, each with its count. */
  bins: PharmacyhatchReturn[];
}

export interface PharmacyhatchReturn {
  id: string;
  /** Bin as written, such as Tablets. */
  label: string;
  /** Items in the bin. */
  items: number;
}

/** A returns bins row. A bin for each category filled to its count with the number above it, and a line in words (Returns 3 bins, 18 items, most Tablets). Counts are props from the counter, display only, nothing is advised. */
const PharmacyhatchReturnsRow = React.forwardRef<HTMLDivElement, PharmacyhatchReturnsRowProps>(({ bins, className, ...props }, ref) => {
  const total = bins.reduce((a, x) => a + x.items, 0);
  const top = Math.max(0, ...bins.map((x) => x.items));
  const most = bins.find((x) => x.items === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{bins.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><span>{x.items}</span><span className="flex w-8 items-end rounded-b-md border-2 border-t-0 border-foreground bg-card" style={{ height: "48px" }}><span className="block w-full bg-foreground" style={{ height: `${top ? (x.items / top) * 100 : 0}%` }} /></span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bins.length === 0 || !most || total === 0 ? "Returns none in the bins" : `Returns ${bins.length} ${bins.length === 1 ? "bin" : "bins"}, ${total} ${total === 1 ? "item" : "items"}, most ${most.label}`}</p>
    </div>
  );
});
PharmacyhatchReturnsRow.displayName = "PharmacyhatchReturnsRow";

export { PharmacyhatchReturnsRow };
