"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RecitalCountdownChipProps extends Omit<Base, "ref"> {
  /** Whole days until the recital. Negative once it has passed. */
  daysLeft: number;
}

/** Recital countdown chip. Says the days in words. */
export const RecitalCountdownChip = React.forwardRef<HTMLSpanElement, RecitalCountdownChipProps>(({ daysLeft, className, label, ...props }, ref) => {
  const text = label ?? (daysLeft < 0 ? "Recital done" : daysLeft === 0 ? "Recital today" : `Recital in ${daysLeft} ${daysLeft === 1 ? "day" : "days"}`);
  return <span ref={ref} role="status" className={cn("inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold tabular-nums text-foreground", daysLeft >= 0 && daysLeft <= 3 ? "bg-warning/20" : "bg-muted", className)} {...props}>{text}</span>;
});
RecitalCountdownChip.displayName = "RecitalCountdownChip";
