"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IcerinkWarmRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Warm room seats taken. */
  taken: number;
  /** Seats in the warm room. */
  seats: number;
}


/** A warm room row. Ten seat shapes filled in step with the share of seats taken and a line in words (Warm room 14 of 20 seats taken, 70%). The share is rounded. Counts are props from the desk, nothing is advised. */
const IcerinkWarmRow = React.forwardRef<HTMLDivElement, IcerinkWarmRowProps>(({ taken, seats, className, ...props }, ref) => {
  const pct = seats > 0 ? Math.min(100, Math.round((taken / seats) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-6 flex-1 rounded-t-md border-2 border-foreground", i < n ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Warm room ${taken} of ${seats} seats taken, ${pct}%`}</p>
    </div>
  );
});
IcerinkWarmRow.displayName = "IcerinkWarmRow";

export { IcerinkWarmRow };
