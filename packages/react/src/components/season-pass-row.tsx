"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SeasonPassRowProps extends React.HTMLAttributes<HTMLDivElement> {
  level?: number;
  xp?: number;
  xpToNext?: number;
  freeReward?: string;
  premiumReward?: string;
  premium?: boolean;
}

/** Season pass track row: level, XP bar, free and premium reward markers. */
export const SeasonPassRow = React.forwardRef<HTMLDivElement, SeasonPassRowProps>(function SeasonPassRow(
  { className, level = 27, xp = 4200, xpToNext = 6000, freeReward = "Player card", premiumReward = "Vandal skin", premium = true, ...props }, ref
) {
  const pct = xpToNext > 0 ? Math.min(100, Math.round((xp / xpToNext) * 100)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">Season pass <span className="tabular-nums">level {level}</span></p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{xp.toLocaleString()} / {xpToNext.toLocaleString()} XP</span>
      </div>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={xpToNext} aria-valuenow={xp} aria-label={`Season pass level ${level}: ${pct}% to next level`} className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg bg-muted px-2 py-1.5">
          <p className="text-[9px] font-semibold uppercase text-muted-foreground">Free</p>
          <p className="break-words text-foreground">{freeReward}</p>
        </div>
        <div className={cn("rounded-lg px-2 py-1.5", premium ? "bg-warning/10" : "bg-muted")}>
          <p className={cn("text-[9px] font-semibold uppercase", premium ? "text-warning" : "text-muted-foreground")}>Premium{premium ? "" : " (locked)"}</p>
          <p className={cn("break-words", premium ? "text-foreground" : "text-muted-foreground")}>{premiumReward}</p>
        </div>
      </div>
    </div>
  );
});
