"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ReviewReminderChipProps extends Base {
  /** Items waiting for a review. */
  count: number;
  /** Days left to review. */
  daysLeft?: number;
}

/** Review reminder chip. Says Review N items with the days left. */
export const ReviewReminderChip = React.forwardRef<HTMLSpanElement, ReviewReminderChipProps>(({ count, daysLeft, className, label, ...props }, ref) => {
  return (
    <span ref={ref} className={cn("inline-flex h-6 items-center rounded-full bg-muted px-2 text-xs font-semibold tabular-nums text-foreground", className)} {...props}>{label ?? `Review ${count} ${count === 1 ? "item" : "items"}${daysLeft !== undefined ? ` · ${daysLeft} ${daysLeft === 1 ? "day" : "days"} left` : ""}`}</span>
  );
});
ReviewReminderChip.displayName = "ReviewReminderChip";
