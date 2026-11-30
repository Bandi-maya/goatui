"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PharmacyhatchRushRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rush entries, each with its count. */
  hours: PharmacyhatchRush[];
}

export interface PharmacyhatchRush {
  id: string;
  /** Hour as written, such as 11:00. */
  label: string;
  /** Scripts handed in that hour. */
  scripts: number;
}

/** A rush row. A bar for each hour as tall as its scripts with the hour under it, the busiest solid, and a line in words (Rush 4 hours, 84 scripts, busiest 11:00). Counts are props from the counter, display only, nothing is advised. */
const PharmacyhatchRushRow = React.forwardRef<HTMLDivElement, PharmacyhatchRushRowProps>(({ hours, className, ...props }, ref) => {
  const total = hours.reduce((a, x) => a + x.scripts, 0);
  const top = Math.max(0, ...hours.map((x) => x.scripts));
  const most = hours.find((x) => x.scripts === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-1.5 text-xs font-bold tabular-nums text-foreground">{hours.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><span>{x.scripts}</span><span className={cn("block w-6 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(6, top ? (x.scripts / top) * 56 : 6)}px` }} /><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{hours.length === 0 || !most || total === 0 ? "Rush no scripts" : `Rush ${hours.length} ${hours.length === 1 ? "hour" : "hours"}, ${total} ${total === 1 ? "script" : "scripts"}, busiest ${most.label}`}</p>
    </div>
  );
});
PharmacyhatchRushRow.displayName = "PharmacyhatchRushRow";

export { PharmacyhatchRushRow };
