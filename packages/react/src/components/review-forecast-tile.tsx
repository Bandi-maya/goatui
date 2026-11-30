"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReviewForecastTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Due reviews for each of the next 7 days, index 0 = today. */
  days?: number[];
  deck?: string;
}

const DEMO = [48, 32, 26, 40, 18, 22, 35];
const DAY_LABELS = ["Today", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

/** Review forecast tile: due reviews per day for the coming week. */
export const ReviewForecastTile = React.forwardRef<HTMLDivElement, ReviewForecastTileProps>(function ReviewForecastTile(
  { className, days = DEMO, deck = "Spanish B1", ...props }, ref
) {
  const max = Math.max(1, ...days);
  const total = days.reduce((a, b) => a + b, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{deck} forecast</p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{total} due this week</span>
      </div>
      <div className="mt-2 flex items-end gap-1.5" role="img" aria-label={`Reviews due per day: ${days.join(", ")}`}>
        {days.map((n, i) => (
          <div key={i} className="flex min-w-0 flex-1 flex-col items-center gap-1">
            <span className="text-[9px] tabular-nums text-muted-foreground">{n}</span>
            <div className={cn("w-full rounded-t-sm", i === 0 ? "bg-primary" : "bg-primary/30")} style={{ height: `${8 + (n / max) * 40}px` }} />
            <span className="break-words text-center text-[9px] text-muted-foreground">{DAY_LABELS[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
});
