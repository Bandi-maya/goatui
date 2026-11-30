"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OilGradeSpecChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  grade?: string;
  litres?: number;
  synthetic?: boolean;
}

/** Oil grade spec chip: the engine oil grade, quantity and type for the service. */
export const OilGradeSpecChip = React.forwardRef<HTMLSpanElement, OilGradeSpecChipProps>(function OilGradeSpecChip(
  { className, grade = "5W-30", litres = 4.2, synthetic = true, ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1 text-xs text-foreground", className)} {...props}>
      <span className="font-semibold tabular-nums">{grade}</span>
      <span className="tabular-nums">{litres} L</span>
      <span className="text-muted-foreground">{synthetic ? "fully synthetic" : "mineral"}</span>
    </span>
  );
});
