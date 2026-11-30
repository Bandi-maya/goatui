"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaddlelaunchGroupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Riders in the group. */
  riders: number;
  /** Most riders the desk lists for a group. */
  maxRiders: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A group size row. One round cell per rider with a dashed cell for each place left and a dashed warning cell for each rider over, and a line in words (Group 4 of 6 riders, 2 places left, or Group 7 riders, 1 over the 6 limit). The frame turns to the warning token over the limit. Counts are props from the desk, nothing is advised. */
const PaddlelaunchGroupRow = React.forwardRef<HTMLDivElement, PaddlelaunchGroupRowProps>(({ riders, maxRiders, className, ...props }, ref) => {
  const over = riders > maxRiders;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: Math.max(riders, maxRiders) }, (_, i) => (<span key={i} className={cn("h-6 flex-1 rounded-full border-2", i < Math.min(riders, maxRiders) ? "border-foreground bg-foreground" : i < riders ? "border-dashed border-warning bg-card" : "border-dashed border-foreground bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Group ${riders} riders, ${riders - maxRiders} over the ${maxRiders} limit` : `Group ${riders} of ${maxRiders} riders, ${maxRiders - riders} places left`}</p>
    </div>
  );
});
PaddlelaunchGroupRow.displayName = "PaddlelaunchGroupRow";

export { PaddlelaunchGroupRow };
