"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface HazardPerceptionPracticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  set?: string;
  note?: string;
  done?: boolean;
}

/** Hazard perception practice row: the practice clip set and whether it is done (status only). */
export const HazardPerceptionPracticeRow = React.forwardRef<HTMLDivElement, HazardPerceptionPracticeRowProps>(function HazardPerceptionPracticeRow(
  { className, set = "Hazard clips, set 2", note = "Practice set from the learner app", done = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{set}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", done ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{done ? "Done" : "To do"}</span>
    </div>
  );
});
