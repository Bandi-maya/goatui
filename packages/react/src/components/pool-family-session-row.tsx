"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PoolFamilySessionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  session?: string;
  note?: string;
  booked?: boolean;
}

/** Pool family session row: the family swim session and whether it is booked. */
export const PoolFamilySessionRow = React.forwardRef<HTMLDivElement, PoolFamilySessionRowProps>(function PoolFamilySessionRow(
  { className, session = "Family swim, Sunday 10 AM", note = "Shallow end with floats area", booked = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{session}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", booked ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{booked ? "Booked" : "Open"}</span>
    </div>
  );
});
