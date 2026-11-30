"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockClockBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Time text, for example 09:41. Passed in, not read from the clock. */
  time: string;
  /** Date text, for example Friday 29 November. */
  date: string;
  /** Optional line under the date, for example a next alarm. */
  extra?: string;
}

/** The lock screen clock block. A very large time, the date, and an optional extra line such as the next alarm. Display text only, so the host decides when it changes. */
const LockClockBlock = React.forwardRef<HTMLDivElement, LockClockBlockProps>(({ time, date, extra, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-sm flex-col items-center rounded-md border border-border bg-card px-4 py-6 text-center", className)} {...props}>
    <p className="text-sm font-semibold text-foreground">{date}</p>
    <p aria-label={`Time ${time}`} className="text-7xl font-semibold leading-none tracking-tight tabular-nums text-foreground">{time}</p>
    {extra && <p className="mt-2 text-xs text-muted-foreground">{extra}</p>}
  </div>
));
LockClockBlock.displayName = "LockClockBlock";

export { LockClockBlock };
