"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PoolTowelHireRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  available?: boolean;
}

/** Pool towel hire row: the towel hire note and whether hire is available. */
export const PoolTowelHireRow = React.forwardRef<HTMLDivElement, PoolTowelHireRowProps>(function PoolTowelHireRow(
  { className, item = "Towel hire at reception", note = "Small charge paid at the desk", available = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", available ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{available ? "Available" : "Unavailable"}</span>
    </div>
  );
});
