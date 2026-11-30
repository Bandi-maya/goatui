"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DaycampSpotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days with the dogs booked on each. */
  days: DaycampDay[];
  /** Dogs the centre takes in a day. */
  cap: number;
}

export interface DaycampDay {
  id: string;
  /** Day as written, for example Mon. */
  label: string;
  /** Dogs booked. */
  booked: number;
}

/** A spots by day row. A column per day sized by the dogs booked with a dashed outline when full, and a line in words (Fullest: Wed, 24 booked, full at 24, or No dogs booked). Counts and the cap are props from the desk, nothing is booked. */
const DaycampSpotRow = React.forwardRef<HTMLDivElement, DaycampSpotRowProps>(({ days, cap, className, ...props }, ref) => {
  const top = Math.max(cap, ...days.map((d) => d.booked), 1);
  const peak = days.reduce<DaycampDay | undefined>((a, d) => (!a || d.booked > a.booked ? d : a), undefined);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex h-20 items-end gap-2">{days.map((d) => { const f = d.booked >= cap; return (
        <div key={d.id} className="flex h-full flex-1 flex-col items-center justify-end gap-1"><span className="text-xs font-semibold text-foreground">{d.booked}</span><span aria-hidden className={cn("w-full rounded-md border-2 border-foreground", f ? "border-dashed bg-card" : "bg-foreground")} style={{ height: `${(d.booked / top) * 70}%` }} /><span className="text-xs text-muted-foreground">{d.label}</span></div>); })}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{!peak || peak.booked === 0 ? "No dogs booked" : `Fullest: ${peak.label}, ${peak.booked} booked${peak.booked >= cap ? `, full at ${cap}` : `, cap ${cap}`}`}</p>
    </div>
  );
});
DaycampSpotRow.displayName = "DaycampSpotRow";

export { DaycampSpotRow };
