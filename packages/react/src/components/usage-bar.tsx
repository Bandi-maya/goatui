"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface UsageBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  label?: string;
  /** 0-100. */
  value?: number;
  /** Text after the percent, e.g. "of 4 cores". */
  caption?: string;
  /** Threshold above which the bar turns warning. Default 70. */
  warnAt?: number;
  /** Threshold above which the bar turns destructive. Default 90. */
  dangerAt?: number;
}

/** Resource usage bar (CPU, memory) with threshold tones. */
export const UsageBar = React.forwardRef<HTMLDivElement, UsageBarProps>(function UsageBar(
  { className, label = "CPU", value = 42, caption, warnAt = 70, dangerAt = 90, ...props }, ref
) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const tone = pct >= dangerAt ? "bg-destructive" : pct >= warnAt ? "bg-warning" : "bg-success";
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-medium text-foreground">{label}</span>
        <span className="text-xs tabular-nums text-muted-foreground">
          {pct}%{caption ? ` ${caption}` : ""}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted"
      >
        <div className={cn("h-full rounded-full transition-[width] duration-300 ease-out motion-reduce:transition-none", tone)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
});
