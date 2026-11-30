"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface EpisodeLengthChipProps extends Base {
  /** Length in seconds. */
  seconds: number;
}

/** Episode length chip. Reads as 45 sec, 42 min or 1 h 5 min. */
export const EpisodeLengthChip = React.forwardRef<HTMLSpanElement, EpisodeLengthChipProps>(({ seconds, className, label, ...props }, ref) => {
  const m = Math.round(seconds / 60);
  const text = seconds < 60 ? `${Math.max(0, Math.round(seconds))} sec` : m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`;
  return (
    <span ref={ref} className={cn("inline-flex h-6 items-center rounded-full bg-muted px-2 text-xs font-semibold tabular-nums text-foreground", className)} {...props}>{label ?? text}</span>
  );
});
EpisodeLengthChip.displayName = "EpisodeLengthChip";
