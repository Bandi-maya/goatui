"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EditingTurnaroundChipPropsExtra2 extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  days?: number;
  rush?: boolean;
}

/** Editing turnaround chip: how many days until edited photos arrive, with a rush state. */
export const EditingTurnaroundChipExtra2 = React.forwardRef<HTMLSpanElement, EditingTurnaroundChipPropsExtra2>(function EditingTurnaroundChipExtra2(
  { className, days = 14, rush = false, ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", rush ? "border-warning/40 bg-warning/10 text-warning" : "border-border bg-muted text-foreground", className)} {...props}>
      <span className="font-semibold tabular-nums">{days} {days === 1 ? "day" : "days"}</span>
      <span>{rush ? "rush edit" : "standard edit"}</span>
    </span>
  );
});
