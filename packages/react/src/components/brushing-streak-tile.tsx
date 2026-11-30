"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BrushingDay {
  label: string;
  morning: boolean;
  night: boolean;
}

export interface BrushingStreakTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  streak?: number;
  days?: BrushingDay[];
}

const DEMO: BrushingDay[] = [
  { label: "M", morning: true, night: true },
  { label: "T", morning: true, night: true },
  { label: "W", morning: true, night: false },
  { label: "T", morning: true, night: true },
  { label: "F", morning: true, night: true },
  { label: "S", morning: false, night: true },
  { label: "S", morning: true, night: true },
];

/** Brushing streak tile: consecutive-day streak with AM and PM marks for the week. */
export const BrushingStreakTile = React.forwardRef<HTMLDivElement, BrushingStreakTileProps>(function BrushingStreakTile(
  { className, streak = 12, days = DEMO, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-medium text-foreground">Brushing streak</p>
        <p className="text-sm tabular-nums text-muted-foreground">
          <span className="font-bold text-primary">{streak}</span> days
        </p>
      </div>
      <div className="mt-2 flex justify-between gap-1" role="img" aria-label={`${streak} day streak; morning and night brushes for the last 7 days`}>
        {days.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <div className="flex gap-0.5">
              <span className={cn("size-2.5 rounded-full", d.morning ? "bg-primary" : "bg-muted")} />
              <span className={cn("size-2.5 rounded-full", d.night ? "bg-primary" : "bg-muted")} />
            </div>
            <span className="text-[9px] font-medium text-muted-foreground">{d.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[10px] text-muted-foreground">Left dot morning, right dot night.</p>
    </div>
  );
});
