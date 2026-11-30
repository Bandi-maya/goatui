"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FilingDeadlineCountdownChipProps extends Base {
  /** Days until the filing deadline. Negative once overdue. */
  daysLeft: number;
}

/** Filing deadline countdown chip. Says Filing due in N days, today, or Filing overdue N days. */
export const FilingDeadlineCountdownChip = React.forwardRef<HTMLSpanElement, FilingDeadlineCountdownChipProps>(({ daysLeft, className, label, ...props }, ref) => {
  const abs = Math.abs(daysLeft);
  const text = daysLeft < 0 ? `Filing overdue ${abs} ${abs === 1 ? "day" : "days"}` : daysLeft === 0 ? "Filing due today" : `Filing due in ${daysLeft} ${daysLeft === 1 ? "day" : "days"}`;
  return (
    <span ref={ref} className={cn("inline-flex h-6 items-center rounded-full px-2 text-xs font-semibold tabular-nums text-foreground", daysLeft < 0 ? "bg-destructive/15" : daysLeft <= 7 ? "bg-warning/20" : "bg-primary/10", className)} {...props}>{label ?? text}</span>
  );
});
FilingDeadlineCountdownChip.displayName = "FilingDeadlineCountdownChip";
