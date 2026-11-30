"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EditingTurnaroundChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /** Promised turnaround in days. */
  days: number;
  /** Whether it is a rush job. */
  rush?: boolean;
}

/** An editing turnaround chip. The promise in words (Back in 14 days, Back in 3 days, Back in 1 day) and a Rush word with a primary frame for rush jobs. Standard jobs use a plain frame. */
const EditingTurnaroundChip = React.forwardRef<HTMLSpanElement, EditingTurnaroundChipProps>(({ days, rush, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex max-w-full items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold text-foreground", rush ? "border-primary bg-primary text-primary-foreground" : "border-border bg-muted", className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="10" r="7" /><path d="M10 6v4l3 2" /></svg>
    <span>{rush ? "Rush, " : ""}back in {days} {days === 1 ? "day" : "days"}</span>
  </span>
));
EditingTurnaroundChip.displayName = "EditingTurnaroundChip";

export { EditingTurnaroundChip };
