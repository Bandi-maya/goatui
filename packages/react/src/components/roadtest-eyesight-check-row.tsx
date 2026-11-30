"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface RoadtestEyesightCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  passed?: boolean;
}

/** Roadtest eyesight check row: the eyesight check and whether it is passed */
export const RoadtestEyesightCheckRow = React.forwardRef<HTMLDivElement, RoadtestEyesightCheckRowProps>(function RoadtestEyesightCheckRow(
  { className, item = "Number plate read at twenty metres", note = "Read before the drive starts", passed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", passed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{passed ? "Passed" : "Not passed"}</span>
    </div>
  );
});
