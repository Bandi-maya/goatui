"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MatchingGiftDeadlineChipProps extends Base {
  /** Days until the match ends. Zero or negative once over. */
  daysLeft: number;
}

/** Matching gift deadline chip. Says Matching ends in N days, today, or Matching ended. */
export const MatchingGiftDeadlineChip = React.forwardRef<HTMLSpanElement, MatchingGiftDeadlineChipProps>(({ daysLeft, className, label, ...props }, ref) => {
  const text = daysLeft < 0 ? "Matching ended" : daysLeft === 0 ? "Matching ends today" : `Matching ends in ${daysLeft} ${daysLeft === 1 ? "day" : "days"}`;
  return (
    <span ref={ref} className={cn("inline-flex h-6 items-center rounded-full px-2 text-xs font-semibold tabular-nums text-foreground", daysLeft < 0 ? "bg-muted" : daysLeft <= 3 ? "bg-warning/20" : "bg-primary/10", className)} {...props}>{label ?? text}</span>
  );
});
MatchingGiftDeadlineChip.displayName = "MatchingGiftDeadlineChip";
