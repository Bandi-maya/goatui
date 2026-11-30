"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProjectEstimateTileProps extends React.HTMLAttributes<HTMLDivElement> {
  project?: string;
  hoursMin?: number;
  hoursMax?: number;
  costMin?: number;
  costMax?: number;
  currency?: string;
  confidence?: "rough" | "planned" | "priced";
}

/** Project time and cost estimate tile: ranges with confidence. */
export const ProjectEstimateTile = React.forwardRef<HTMLDivElement, ProjectEstimateTileProps>(function ProjectEstimateTile(
  { className, project = "Tote bag", hoursMin = 3, hoursMax = 5, costMin = 18, costMax = 26, currency = "$", confidence = "planned", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{project}</p>
        <span className={cn(
          "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium capitalize",
          confidence === "priced" ? "bg-success/10 text-success" : confidence === "planned" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
        )}>{confidence} estimate</span>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-muted px-3 py-2">
          <p className="text-lg font-semibold tabular-nums text-foreground">{hoursMin}-{hoursMax}h</p>
          <p className="text-[10px] text-muted-foreground">time needed</p>
        </div>
        <div className="rounded-lg bg-muted px-3 py-2">
          <p className="text-lg font-semibold tabular-nums text-foreground">{currency}{costMin}-{costMax}</p>
          <p className="text-[10px] text-muted-foreground">materials cost</p>
        </div>
      </div>
    </div>
  );
});
