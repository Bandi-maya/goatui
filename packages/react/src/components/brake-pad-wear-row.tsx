"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BrakePadWearRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  axle?: string;
  mmLeft?: number;
}

/** Brake pad wear row: pad thickness left on an axle, warning at 3 mm and urgent at 2 mm. */
export const BrakePadWearRow = React.forwardRef<HTMLDivElement, BrakePadWearRowProps>(function BrakePadWearRow(
  { className, axle = "Front axle", mmLeft = 4.5, ...props }, ref
) {
  const state = mmLeft <= 2 ? "now" : mmLeft <= 3 ? "soon" : "ok";
  const pct = Math.min(100, Math.round((mmLeft / 10) * 100));
  const fill = state === "now" ? "bg-destructive" : state === "soon" ? "bg-warning" : "bg-success";
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{axle}</p>
        <p className={cn("shrink-0 text-xs font-medium tabular-nums", state === "now" ? "text-destructive" : state === "soon" ? "text-warning" : "text-muted-foreground")}>{mmLeft} mm{state === "now" ? " · Replace now" : state === "soon" ? " · Replace soon" : ""}</p>
      </div>
      <div role="img" aria-label={`${mmLeft} millimetres of pad left`} className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", fill)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
});
