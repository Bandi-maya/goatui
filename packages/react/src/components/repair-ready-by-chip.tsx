"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RepairReadyByChipProps extends Base {
  /** Ready-by text, for example "5 pm today". */
  readyBy: string;
  /** True when the shop expects to miss the time. */
  delayed?: boolean;
}

/** Repair ready by chip. Says Ready by a time or Delayed. */
export const RepairReadyByChip = React.forwardRef<HTMLSpanElement, RepairReadyByChipProps>(({ readyBy, delayed, className, label, ...props }, ref) => {
  return (
    <span ref={ref} className={cn("inline-flex h-6 items-center rounded-full px-2 text-xs font-semibold tabular-nums text-foreground", delayed ? "bg-warning/20" : "bg-primary/10", className)} {...props}>{label ?? (delayed ? `Delayed, now ${readyBy}` : `Ready by ${readyBy}`)}</span>
  );
});
RepairReadyByChip.displayName = "RepairReadyByChip";
