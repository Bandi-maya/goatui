"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface StationerBulkOrderBoxedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  boxed?: boolean;
}

/** Stationer bulk order boxed row: the bulk order and whether it is boxed. */
export const StationerBulkOrderBoxedRow = React.forwardRef<HTMLDivElement, StationerBulkOrderBoxedRowProps>(function StationerBulkOrderBoxedRow(
  { className, item = "Bulk order, office pens", note = "Packed for the courier", boxed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", boxed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{boxed ? "Boxed" : "Not boxed"}</span>
    </div>
  );
});
