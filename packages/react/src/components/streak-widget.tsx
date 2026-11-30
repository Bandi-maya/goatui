"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StreakWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current streak in days. */
  streak: number;
  best?: number;
  /** Last seven days, oldest first. True means the day counted. */
  week: readonly boolean[];
  /** Short labels for the seven days, oldest first. */
  dayLabels?: readonly string[];
  label?: string;
}

/** Streak count with a seven-day dot row. Shows how far you are from your best and what the next milestone is. */
const StreakWidget = React.forwardRef<HTMLDivElement, StreakWidgetProps>(({ streak, best, week, dayLabels = ["M", "T", "W", "T", "F", "S", "S"], label = "day streak", className, ...props }, ref) => {
  const marks = [3, 7, 14, 30, 60, 100, 365];
  const next = marks.find((m) => m > streak);
  const isBest = best != null && streak >= best && streak > 0;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-end justify-between">
        <div><p className="text-4xl font-semibold tabular-nums text-foreground">{streak}</p><p className="text-sm text-muted-foreground">{label}</p></div>
        {isBest ? <span className="rounded-sm bg-primary px-1.5 py-0.5 text-[11px] font-medium text-primary-foreground">Personal best</span> : best != null && <p className="text-xs tabular-nums text-muted-foreground">Best {best}</p>}
      </div>
      <ul className="mt-4 flex justify-between" aria-label="Last seven days">
        {week.map((on, i) => (
          <li key={i} className="flex flex-col items-center gap-1">
            <span role="img" aria-label={`${dayLabels[i] ?? i + 1}: ${on ? "done" : "missed"}`} className={cn("h-7 w-7 rounded-full border-2", on ? "border-primary bg-primary" : "border-border bg-background")} />
            <span aria-hidden className="text-[11px] text-muted-foreground">{dayLabels[i]}</span>
          </li>
        ))}
      </ul>
      {next && <p className="mt-3 text-xs text-muted-foreground">{next - streak} {next - streak === 1 ? "day" : "days"} to a {next} day streak</p>}
    </div>
  );
});
StreakWidget.displayName = "StreakWidget";

export { StreakWidget };
