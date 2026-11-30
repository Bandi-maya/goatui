"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SolidFoodRowProps extends React.HTMLAttributes<HTMLDivElement> {
  food?: string;
  /** Which introduction day (new foods are tried over several days). */
  day?: number;
  reaction?: "none" | "loved" | "refused" | "rash";
}

const REACTION = {
  none: { label: "No reaction", tone: "bg-muted text-muted-foreground" },
  loved: { label: "Loved it", tone: "bg-success/10 text-success" },
  refused: { label: "Refused", tone: "bg-warning/10 text-warning" },
  rash: { label: "Rash seen", tone: "bg-destructive/10 text-destructive" },
} as const;

/** Solid food introduction row: food, trial day and reaction chip. */
export const SolidFoodRow = React.forwardRef<HTMLDivElement, SolidFoodRowProps>(function SolidFoodRow(
  { className, food = "Avocado", day = 2, reaction = "loved", ...props }, ref
) {
  const r = REACTION[reaction];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{food}</p>
        <p className="break-words text-xs text-muted-foreground">Day {day} of 3</p>
      </div>
      <div className="flex shrink-0 gap-0.5" aria-label={`Trial day ${day} of 3`}>
        {[1, 2, 3].map((d) => (
          <span key={d} className={cn("size-1.5 rounded-full", d <= day ? "bg-primary" : "bg-muted")} />
        ))}
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", r.tone)}>{r.label}</span>
    </div>
  );
});
