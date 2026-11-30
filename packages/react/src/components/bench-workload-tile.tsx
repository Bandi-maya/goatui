"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BenchWorkloadTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bench or tailor name. */
  bench: string;
  /** Hours booked this week. */
  booked: number;
  /** Hours available this week. */
  capacity: number;
  /** Jobs in the queue. */
  jobs: number;
  /** Share of capacity at or above which it is busy. */
  busyAt?: number;
}

/** A tailor bench workload tile. Bench, booked over available hours with a bar, the jobs in the queue and a state in words (Room for more, Busy, Full) with a frame from the success, warning and destructive tokens. Hours come from the parent. */
const BenchWorkloadTile = React.forwardRef<HTMLDivElement, BenchWorkloadTileProps>(({ bench, booked, capacity, jobs, busyAt = 0.8, className, ...props }, ref) => {
  const ratio = capacity > 0 ? booked / capacity : 0, pct = Math.min(100, ratio * 100);
  const full = ratio >= 1, busy = !full && ratio >= busyAt;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-3", full ? "border-destructive" : busy ? "border-warning" : "border-success", className)} {...props}>
      <p className="text-xs text-muted-foreground">{bench}</p>
      <p className="mt-0.5 text-2xl font-semibold leading-none text-foreground">{booked}<span className="ml-1 text-sm font-semibold">of {capacity} h</span></p>
      <div aria-hidden className="mt-2 h-2 w-full overflow-hidden rounded-md bg-muted"><div className="h-full bg-foreground" style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-1.5 text-xs font-semibold text-foreground">{full ? "Full" : busy ? "Busy" : "Room for more"}, {jobs} {jobs === 1 ? "job" : "jobs"} in the queue</p>
    </div>
  );
});
BenchWorkloadTile.displayName = "BenchWorkloadTile";

export { BenchWorkloadTile };
