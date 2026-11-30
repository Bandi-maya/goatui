"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BouldergymPartiesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days with party rooms booked and available. */
  days: BouldergymDay[];
}

export interface BouldergymDay {
  id: string;
  /** Day as written. */
  label: string;
  /** Rooms booked. */
  booked: number;
  /** Rooms in all. */
  rooms: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A party rooms row. A stack of room boxes for each day, solid when booked and an outline when free, with the day label under it, and a line in words (Parties 3 of 6 rooms booked over 2 days). Counts are props from the desk, nothing is advised. */
const BouldergymPartiesRow = React.forwardRef<HTMLDivElement, BouldergymPartiesRowProps>(({ days, className, ...props }, ref) => {
  const b = days.reduce((a, d) => a + d.booked, 0);
  const r = days.reduce((a, d) => a + d.rooms, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-4 text-xs font-bold text-foreground">{days.map((d) => (<li key={d.id} className="flex flex-col items-center gap-1"><span className="flex gap-1">{Array.from({ length: Math.min(d.rooms, 8) }, (_, i) => (<span key={i} className={cn("h-6 w-6 rounded-md border-2 border-foreground", i < d.booked ? "bg-foreground" : "bg-card")} />))}</span><span>{d.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{days.length === 0 ? "Parties none listed" : `Parties ${b} of ${r} rooms booked over ${plural(days.length, "day")}`}</p>
    </div>
  );
});
BouldergymPartiesRow.displayName = "BouldergymPartiesRow";

export { BouldergymPartiesRow };
