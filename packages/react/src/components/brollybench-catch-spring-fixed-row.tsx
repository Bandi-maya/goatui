"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface BrollybenchCatchSpringFixedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  fixed?: boolean;
}

/** Brollybench catch spring fixed row: the catch spring and whether it is fixed. */
export const BrollybenchCatchSpringFixedRow = React.forwardRef<HTMLDivElement, BrollybenchCatchSpringFixedRowProps>(function BrollybenchCatchSpringFixedRow(
  { className, item = "Catch spring, auto open", note = "Fixed in the handle", fixed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", fixed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{fixed ? "Fixed" : "Not fixed"}</span>
    </div>
  );
});
