"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** This-week library digest with per-day bars. */
export interface WeekInPhotosCardProps extends React.HTMLAttributes<HTMLDivElement> {
  weekLabel?: string;
  newPhotos?: number;
  newVideos?: number;
  dailyCounts?: number[];
}

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

export const WeekInPhotosCard = React.forwardRef<HTMLDivElement, WeekInPhotosCardProps>(
  function WeekInPhotosCard(
    {
      className,
      weekLabel = "Nov 17 - 23",
      newPhotos = 84,
      newVideos = 3,
      dailyCounts = [4, 12, 0, 9, 21, 34, 4],
      ...props
    },
    ref
  ) {
    const max = Math.max(...dailyCounts, 1);
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-serif text-lg text-foreground">This week</h4>
          <span className="text-xs text-muted-foreground">{weekLabel}</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground tabular-nums">
          {newPhotos} photos · {newVideos} videos added
        </p>
        <div
          role="img"
          aria-label={`Photos per day: ${dailyCounts.join(", ")}`}
          className="mt-3 flex h-14 items-end gap-1"
        >
          {dailyCounts.map((c, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <span
                className={cn("w-full rounded-sm", c > 0 ? "bg-primary/60" : "bg-border")}
                style={{ height: `${Math.max(8, Math.round((c / max) * 40))}px` }}
              />
              <span className="text-[9px] text-muted-foreground">{DAYS[i]}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
);

export default WeekInPhotosCard;
