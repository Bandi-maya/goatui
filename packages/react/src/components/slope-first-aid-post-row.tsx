"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SlopeFirstAidPostRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  post?: string;
  note?: string;
  staffed?: boolean;
}

/** Slope first aid post row: the first aid post location and whether it is staffed. */
export const SlopeFirstAidPostRow = React.forwardRef<HTMLDivElement, SlopeFirstAidPostRowProps>(function SlopeFirstAidPostRow(
  { className, post = "First aid post at mid station", note = "Marked on the trail map", staffed = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{post}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", staffed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{staffed ? "Staffed" : "Unstaffed"}</span>
    </div>
  );
});
