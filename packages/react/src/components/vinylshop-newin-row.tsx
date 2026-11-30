"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VinylshopNewinRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Recent weeks with records added. */
  weeks: VinylshopWeek[];
}

export interface VinylshopWeek {
  id: string;
  /** Week as written. */
  label: string;
  /** Records added. */
  added: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A new records row. A column for each week sized by records added with the count over it and the busiest week solid, and a line in words (Newin 120 added over 4 weeks, busiest Wk 3). Counts are props from the counter, display only, nothing is advised. */
const VinylshopNewinRow = React.forwardRef<HTMLDivElement, VinylshopNewinRowProps>(({ weeks, className, ...props }, ref) => {
  const top = Math.max(0, ...weeks.map((w) => w.added));
  const total = weeks.reduce((a, w) => a + w.added, 0);
  const most = weeks.find((w) => w.added === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-2 text-xs font-bold tabular-nums text-foreground">{weeks.map((w) => (<li key={w.id} className="flex flex-1 flex-col items-center gap-1"><span>{w.added}</span><span className="flex h-12 w-full items-end"><span className={cn("block w-full rounded-md border-2 border-foreground", w === most ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(8, (w.added / Math.max(1, top)) * 100)}%` }} /></span><span>{w.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{weeks.length === 0 || !most ? "Newin none added" : `Newin ${total} added over ${plural(weeks.length, "week")}, busiest ${most.label}`}</p>
    </div>
  );
});
VinylshopNewinRow.displayName = "VinylshopNewinRow";

export { VinylshopNewinRow };
