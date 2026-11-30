"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FeedingLogRowProps extends React.HTMLAttributes<HTMLDivElement> {
  time?: string;
  kind?: "breast" | "bottle" | "both";
  /** Nursing side, when kind is breast. */
  side?: "left" | "right";
  amountMl?: number;
  durationMin?: number;
}

const KIND_LABEL = { breast: "Breast", bottle: "Bottle", both: "Breast + bottle" } as const;

/** Feeding log row: time, kind, nursing side and amount. */
export const FeedingLogRow = React.forwardRef<HTMLDivElement, FeedingLogRowProps>(function FeedingLogRow(
  { className, time = "9:30 AM", kind = "breast", side = "left", amountMl, durationMin = 15, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className="w-16 shrink-0 text-xs tabular-nums text-muted-foreground">{time}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm text-foreground">
          {KIND_LABEL[kind]}
          {kind !== "bottle" && side && <span className="text-muted-foreground"> ({side} side)</span>}
        </p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">
          {amountMl !== undefined ? `${amountMl} ml` : `${durationMin} min`}
        </p>
      </div>
      <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{KIND_LABEL[kind]}</span>
    </div>
  );
});
