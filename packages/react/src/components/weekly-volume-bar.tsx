"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeeklyVolumeDay {
  /** Day label, e.g. "Mon". */
  label: string;
  /** Total volume (sets x reps x load) for the day. */
  volume: number;
}

export interface WeeklyVolumeBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  days?: WeeklyVolumeDay[];
  /** Unit label, e.g. "kg". */
  unit?: string;
}

/** Weekly volume bar: per-day training volume bars for the week. */
export const WeeklyVolumeBar = React.forwardRef<HTMLDivElement, WeeklyVolumeBarProps>(function WeeklyVolumeBar(
  { className, title = "Weekly volume", days = [], unit, ...props }, ref
) {
  const max = Math.max(1, ...days.map((d) => d.volume));
  const total = days.reduce((s, d) => s + d.volume, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="text-xs tabular-nums text-muted-foreground">
          {total.toLocaleString()}{unit && ` ${unit}`}
        </p>
      </div>
      <div role="img" aria-label={`${title}: ` + days.map((d) => `${d.label} ${d.volume}`).join(", ")} className="mt-3 flex h-24 items-end gap-1.5">
        {days.map((d) => (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-1">
            <div
              aria-hidden="true"
              style={{ height: `${Math.max(3, (d.volume / max) * 100)}%` }}
              className={cn("w-full rounded-t transition-[height] duration-300 ease-out motion-reduce:transition-none", d.volume > 0 ? "bg-primary" : "bg-muted")}
            />
            <span className="text-[10px] text-muted-foreground">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
});
