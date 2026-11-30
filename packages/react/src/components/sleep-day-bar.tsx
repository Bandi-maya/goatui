"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SleepBlock {
  /** Minutes from midnight. */
  start: number;
  end: number;
}

export interface SleepDayBarProps extends React.HTMLAttributes<HTMLDivElement> {
  blocks?: SleepBlock[];
  day?: string;
}

const DEMO: SleepBlock[] = [
  { start: 0, end: 420 },
  { start: 560, end: 650 },
  { start: 780, end: 870 },
  { start: 1170, end: 1440 },
];

function fmt(min: number) {
  const h = Math.floor(min / 60) % 24;
  const m = min % 60;
  const ampm = h < 12 ? "AM" : "PM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
}

/** Sleep session bar for the day: sleep blocks on a 24-hour track. */
export const SleepDayBar = React.forwardRef<HTMLDivElement, SleepDayBarProps>(function SleepDayBar(
  { className, blocks = DEMO, day = "Today", ...props }, ref
) {
  const total = blocks.reduce((s, b) => s + Math.max(0, b.end - b.start), 0);
  const hrs = Math.floor(total / 60);
  const mins = total % 60;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{day} sleep</p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{hrs}h {mins}m total</span>
      </div>
      <div
        className="relative mt-2 h-6 w-full overflow-hidden rounded-md bg-muted"
        role="img"
        aria-label={`Sleep blocks: ${blocks.map((b) => `${fmt(b.start)} to ${fmt(b.end)}`).join(", ")}`}
      >
        {blocks.map((b, i) => (
          <div
            key={i}
            className="absolute top-0 h-full rounded-sm bg-primary/70"
            style={{ left: `${(b.start / 1440) * 100}%`, width: `${((b.end - b.start) / 1440) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[9px] tabular-nums text-muted-foreground">
        <span>12 AM</span><span>6 AM</span><span>12 PM</span><span>6 PM</span><span>12 AM</span>
      </div>
    </div>
  );
});
