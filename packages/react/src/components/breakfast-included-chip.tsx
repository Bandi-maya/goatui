"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface BreakfastIncludedChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  included?: boolean;
  hours?: string;
}

/** Breakfast included chip: whether breakfast is part of the stay and when it is served. */
export const BreakfastIncludedChip = React.forwardRef<HTMLSpanElement, BreakfastIncludedChipProps>(function BreakfastIncludedChip(
  { className, included = true, hours = "6:30 to 10:30 AM", ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", included ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground", className)} {...props}>
      <span className="font-semibold">{included ? "Breakfast included" : "Breakfast not included"}</span>
      {included ? <span className="break-words tabular-nums opacity-80">{hours}</span> : null}
    </span>
  );
});
