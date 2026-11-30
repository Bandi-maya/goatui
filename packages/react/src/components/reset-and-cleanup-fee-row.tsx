"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ResetAndCleanupFeeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  fee?: string;
  included?: boolean;
}

/** Reset and cleanup fee row: what the studio charges to reset the floor and whether it is included in the hire. */
export const ResetAndCleanupFeeRow = React.forwardRef<HTMLDivElement, ResetAndCleanupFeeRowProps>(function ResetAndCleanupFeeRow(
  { className, item = "Floor reset and cleanup", fee = "$80 flat fee", included = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{fee}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", included ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{included ? "Included" : "Extra"}</span>
    </div>
  );
});
