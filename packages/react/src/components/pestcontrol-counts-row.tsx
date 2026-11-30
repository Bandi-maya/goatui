"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PestcontrolCountsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Catch counts for each recent visit, oldest first. */
  visits: PestcontrolCount[];
}

export interface PestcontrolCount {
  id: string;
  /** Visit as written, such as a date. */
  label: string;
  /** Catch counted at the visit. */
  caught: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A catch counts row. A column for each recent visit, sized by the catch with the count over it, and a line in words (Counts 6 visits, latest 4, peak 9). Counts are props from the desk, nothing is advised. */
const PestcontrolCountsRow = React.forwardRef<HTMLDivElement, PestcontrolCountsRowProps>(({ visits, className, ...props }, ref) => {
  const top = Math.max(1, ...visits.map((v) => v.caught));
  const last = visits[visits.length - 1];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-2 text-xs font-bold tabular-nums text-foreground">{visits.map((v, i) => (<li key={v.id} className="flex flex-1 flex-col items-center gap-1"><span>{v.caught}</span><span className="flex h-12 w-full items-end"><span className={cn("block w-full rounded-md border-2 border-foreground", i === visits.length - 1 ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(8, (v.caught / top) * 100)}%` }} /></span><span>{v.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{last ? `Counts ${plural(visits.length, "visit")}, latest ${last.caught}, peak ${Math.max(...visits.map((v) => v.caught))}` : "Counts none yet"}</p>
    </div>
  );
});
PestcontrolCountsRow.displayName = "PestcontrolCountsRow";

export { PestcontrolCountsRow };
