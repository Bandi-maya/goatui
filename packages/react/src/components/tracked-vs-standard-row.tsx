"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TrackedVsStandardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  service?: string;
  note?: string;
  tracked?: boolean;
}

/** Tracked or standard row: shows whether a service is tracked or standard and what that means for the parcel. */
export const TrackedVsStandardRow = React.forwardRef<HTMLDivElement, TrackedVsStandardRowProps>(function TrackedVsStandardRow(
  { className, service = "Parcel Post", note = "Scans at each depot, shown in the app", tracked = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{service}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tracked ? "border-primary/40 bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground")}>{tracked ? "Tracked" : "Standard"}</span>
    </div>
  );
});
