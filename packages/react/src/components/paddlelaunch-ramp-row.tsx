"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaddlelaunchRampRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Craft waiting at the ramp. */
  waiting: number;
  /** Minutes the desk lists for each launch. */
  minEach: number;
}


/** A ramp queue row. A slope line with one pill for each craft waiting and a line in words (Ramp 3 craft waiting, 6 min at 2 min each, or Ramp clear, no craft waiting). The minutes are the craft waiting times the minutes each. Counts are props from the desk, nothing is advised. */
const PaddlelaunchRampRow = React.forwardRef<HTMLDivElement, PaddlelaunchRampRowProps>(({ waiting, minEach, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex items-end gap-1 border-b-2 border-foreground pb-1">{Array.from({ length: waiting }, (_, i) => (<span key={i} className="h-3 w-8 rounded-full border-2 border-foreground bg-foreground" />))}{waiting === 0 ? <span className="h-3 w-8 rounded-full border-2 border-dashed border-foreground" /> : null}</div>
    <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{waiting === 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{waiting === 0 ? "Ramp clear, no craft waiting" : `Ramp ${waiting} craft waiting, ${waiting * minEach} min at ${minEach} min each`}</p>
  </div>
));
PaddlelaunchRampRow.displayName = "PaddlelaunchRampRow";

export { PaddlelaunchRampRow };
