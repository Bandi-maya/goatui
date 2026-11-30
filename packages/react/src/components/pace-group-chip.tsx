"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PaceGroup = "A" | "B" | "C" | "D";

export interface PaceGroupChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  group?: PaceGroup;
  speedKph?: string;
}

const TONE: Record<PaceGroup, string> = {
  A: "border-destructive/40 bg-destructive/10 text-destructive",
  B: "border-warning/40 bg-warning/10 text-warning",
  C: "border-success/40 bg-success/10 text-success",
  D: "border-primary/40 bg-primary/10 text-primary",
};

/** Pace group chip: the ride group letter with its average speed range. */
export const PaceGroupChip = React.forwardRef<HTMLSpanElement, PaceGroupChipProps>(function PaceGroupChip(
  { className, group = "B", speedKph = "28 to 30 km/h", ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", TONE[group], className)} {...props}>
      <span className="font-bold">Group {group}</span>
      <span className="break-words tabular-nums opacity-80">{speedKph}</span>
    </span>
  );
});
