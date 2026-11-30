"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeaconVisitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** People inside now. */
  inside: number;
  /** Capacity the site states. */
  capacity: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A people inside row. A bar for the people inside against the capacity and the state in words (42 of 60 inside, 18 places free, or At capacity). The frame turns to the warning token at capacity. Counts are props from the door count, nothing is advised. */
const BeaconVisitRow = React.forwardRef<HTMLDivElement, BeaconVisitRowProps>(({ inside, capacity, className, ...props }, ref) => {
  const full = inside >= capacity;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[full ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="People inside" aria-valuemin={0} aria-valuemax={capacity} aria-valuenow={Math.min(inside, capacity)} className="h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${capacity > 0 ? Math.min(100, (inside / capacity) * 100) : 0}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{full ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{full ? "At capacity" : `${inside} of ${capacity} inside, ${capacity - inside} places free`}</p>
    </div>
  );
});
BeaconVisitRow.displayName = "BeaconVisitRow";

export { BeaconVisitRow };
