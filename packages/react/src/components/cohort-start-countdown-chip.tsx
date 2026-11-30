"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CohortStartCountdownChipProps extends Base {
  /** Days until the cohort starts. Zero or less means it has started. */
  daysToStart: number;
}

/** Cohort start countdown chip. Says Starts in N days, Starts today or Cohort started. */
export const CohortStartCountdownChip = React.forwardRef<HTMLSpanElement, CohortStartCountdownChipProps>(({ daysToStart, className, label, ...props }, ref) => {
  const text = daysToStart < 0 ? "Cohort started" : daysToStart === 0 ? "Starts today" : `Starts in ${daysToStart} ${daysToStart === 1 ? "day" : "days"}`;
  return (
    <span ref={ref} className={cn("inline-flex h-6 items-center rounded-full px-2 text-xs font-semibold tabular-nums text-foreground", daysToStart < 0 ? "bg-success/15" : daysToStart <= 3 ? "bg-warning/20" : "bg-primary/10", className)} {...props}>{label ?? text}</span>
  );
});
CohortStartCountdownChip.displayName = "CohortStartCountdownChip";
