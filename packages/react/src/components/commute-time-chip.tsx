"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type CommuteMode = "train" | "walk" | "drive" | "bike";

export interface CommuteTimeChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  mode?: CommuteMode;
  minutes?: number;
  destination?: string;
}

const MODE_LABEL: Record<CommuteMode, string> = { train: "Metro", walk: "Walk", drive: "Drive", bike: "Cycle" };

/** Commute time chip: minutes to a destination by one travel mode, toned by length. */
export const CommuteTimeChip = React.forwardRef<HTMLSpanElement, CommuteTimeChipProps>(function CommuteTimeChip(
  { className, mode = "train", minutes = 28, destination = "office", ...props }, ref
) {
  const tone = minutes <= 20 ? "bg-success/10 text-success" : minutes <= 40 ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive";
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1 rounded-full px-2.5 py-1 text-xs font-medium", tone, className)} {...props}>
      <span className="tabular-nums">{minutes} min</span>
      <span className="break-words font-normal opacity-80">{MODE_LABEL[mode]} to {destination}</span>
    </span>
  );
});
