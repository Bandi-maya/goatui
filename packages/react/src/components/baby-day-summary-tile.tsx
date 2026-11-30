"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BabyDaySummaryTileProps extends React.HTMLAttributes<HTMLDivElement> {
  day?: string;
  feeds?: number;
  totalMl?: number;
  sleepHrs?: number;
  diapers?: number;
  tummyTimeMin?: number;
}

/** Daily summary totals tile: feeds, sleep, diapers and tummy time. */
export const BabyDaySummaryTile = React.forwardRef<HTMLDivElement, BabyDaySummaryTileProps>(function BabyDaySummaryTile(
  { className, day = "Today", feeds = 7, totalMl = 720, sleepHrs = 13.5, diapers = 6, tummyTimeMin = 25, ...props }, ref
) {
  const stats = [
    { label: "Feeds", value: `${feeds}`, sub: `${totalMl} ml` },
    { label: "Sleep", value: `${sleepHrs}h`, sub: "total" },
    { label: "Diapers", value: `${diapers}`, sub: "changes" },
    { label: "Tummy time", value: `${tummyTimeMin}m`, sub: "today" },
  ];
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{day} at a glance</p>
      <div className="mt-2 grid grid-cols-4 gap-2 text-center">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg bg-muted px-1 py-2">
            <p className="text-base font-semibold tabular-nums text-foreground">{s.value}</p>
            <p className="break-words text-[9px] font-semibold uppercase text-muted-foreground">{s.label}</p>
            <p className="break-words text-[9px] tabular-nums text-muted-foreground">{s.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
});
