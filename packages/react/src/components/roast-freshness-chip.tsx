"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type RoastFreshness = "resting" | "peak" | "fading" | "stale";
export interface RoastFreshnessChipProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Roast date as YYYY-MM-DD. */
  roastDate: string;
  /** Today as YYYY-MM-DD. Passed in so the chip never reads the clock. */
  today: string;
  /** Days of rest before peak. Default 5. */
  restDays?: number;
  /** Last peak day. Default 28. */
  peakDays?: number;
  /** Last fading day. Default 45. */
  fadingDays?: number;
}

const DAY = 86400000;
const TONE: Record<RoastFreshness, string> = { resting: "bg-muted text-foreground", peak: "bg-success/15 text-success", fading: "bg-warning/15 text-warning", stale: "bg-destructive/15 text-destructive" };
const NAME: Record<RoastFreshness, string> = { resting: "Resting", peak: "Peak", fading: "Fading", stale: "Stale" };

/** Freshness chip from the roast date. Says the age and the stage in words. */
export const RoastFreshnessChip = React.forwardRef<HTMLSpanElement, RoastFreshnessChipProps>(({ roastDate, today, restDays = 5, peakDays = 28, fadingDays = 45, className, label, ...props }, ref) => {
  const age = Math.max(0, Math.round((Date.parse(today) - Date.parse(roastDate)) / DAY));
  const stage: RoastFreshness = age < restDays ? "resting" : age <= peakDays ? "peak" : age <= fadingDays ? "fading" : "stale";
  const ago = age === 0 ? "today" : age === 1 ? "1 day ago" : `${age} days ago`;
  return <span ref={ref as React.Ref<HTMLSpanElement>} className={cn("box-border inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-semibold tabular-nums", TONE[stage], className)} {...(props as React.HTMLAttributes<HTMLSpanElement>)}><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />{label ?? "Roasted"} {ago} · {NAME[stage]}</span>;
});
RoastFreshnessChip.displayName = "RoastFreshnessChip";
