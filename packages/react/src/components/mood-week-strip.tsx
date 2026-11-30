"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MoodWeekDay { label: string; /** 1 to 5. Leave out for a day with no entry. */ mood?: number }

export interface MoodWeekStripProps extends React.HTMLAttributes<HTMLDivElement> {
  days: readonly MoodWeekDay[];
  /** Average mood of the week before, for the comparison sentence. */
  previousAverage?: number;
}

/** Seven columns of mood for the week. Bar height and the number above it carry the level, a day without an entry shows a dash, and one sentence gives the average and the change on last week. */
const MoodWeekStrip = React.forwardRef<HTMLDivElement, MoodWeekStripProps>(({ days, previousAverage, className, ...props }, ref) => {
  const logged = days.filter((d) => d.mood !== undefined) as { label: string; mood: number }[];
  const avg = logged.length ? logged.reduce((a, d) => a + d.mood, 0) / logged.length : 0, diff = previousAverage !== undefined ? Math.round((avg - previousAverage) * 10) / 10 : undefined;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">Mood this week</p><p className="text-sm tabular-nums text-foreground">{logged.length ? <>Average <span className="font-semibold">{avg.toFixed(1)}</span></> : "No entries"}</p></div>
      <ol className="mt-2 grid items-end gap-1.5" style={{ gridTemplateColumns: `repeat(${Math.max(days.length, 1)}, minmax(0, 1fr))` }}>
        {days.map((d, i) => (
          <li key={i} className="flex flex-col items-center gap-1" aria-label={`${d.label}: ${d.mood !== undefined ? `mood ${d.mood} of 5` : "no entry"}`}>
            <span aria-hidden className="text-xs font-semibold tabular-nums text-foreground">{d.mood ?? "-"}</span>
            <span aria-hidden className="flex h-16 w-full items-end rounded-md border border-border"><span className={cn("w-full rounded-b-[4px]", d.mood !== undefined ? "bg-foreground" : "")} style={{ height: d.mood !== undefined ? `${(d.mood / 5) * 100}%` : 0 }} /></span>
            <span aria-hidden className="text-xs text-muted-foreground">{d.label}</span>
          </li>
        ))}
      </ol>
      {diff !== undefined && logged.length > 0 && <p className="mt-2 text-xs text-muted-foreground">{diff === 0 ? "Same as last week." : `${diff > 0 ? "Up" : "Down"} ${Math.abs(diff).toFixed(1)} on last week.`}</p>}
    </div>
  );
});
MoodWeekStrip.displayName = "MoodWeekStrip";

export { MoodWeekStrip };
