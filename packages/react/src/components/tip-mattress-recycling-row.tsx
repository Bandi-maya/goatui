"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TipMattressRecyclingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  bay?: string;
  note?: string;
  accepting?: boolean;
}

/** Tip mattress recycling row: the mattress bay and whether it is accepting. */
export const TipMattressRecyclingRow = React.forwardRef<HTMLDivElement, TipMattressRecyclingRowProps>(function TipMattressRecyclingRow(
  { className, bay = "Mattress recycling bay", note = "Wrapped mattresses only", accepting = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{bay}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", accepting ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{accepting ? "Accepting" : "Not accepting"}</span>
    </div>
  );
});
