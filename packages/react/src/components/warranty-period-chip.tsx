"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WarrantyPeriodChipProps extends Base {
  /** Whole days left on the repair warranty. Zero is the last day, negative is expired. */
  daysLeft: number;
}

/** Warranty period chip. The time left is written in days. */
export const WarrantyPeriodChip = React.forwardRef<HTMLSpanElement, WarrantyPeriodChipProps>(({ daysLeft, className, label, ...props }, ref) => {
  const text = daysLeft < 0 ? "Warranty expired" : daysLeft === 0 ? "Warranty ends today" : `Warranty ${daysLeft} ${daysLeft === 1 ? "day" : "days"} left`;
  return <span ref={ref} role="status" className={cn("inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold tabular-nums text-foreground", daysLeft < 0 ? "bg-muted" : daysLeft <= 7 ? "bg-warning/20" : "bg-success/15", className)} {...props}>{label ?? text}</span>;
});
WarrantyPeriodChip.displayName = "WarrantyPeriodChip";
