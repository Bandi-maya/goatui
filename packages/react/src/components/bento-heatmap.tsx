"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE } from "./bento-shared";

export interface BentoHeatmapProps extends React.ComponentPropsWithoutRef<"section"> {
  /** Weeks of data. Default 16. */
  weeks?: number;
  /** Deterministic value (0-8) for a week/day cell. */
  valueAt?: (week: number, day: number) => number;
  dayNames?: string[];
  title?: string;
  unit?: string;
  streakLabel?: string;
  streakSuffix?: string;
  bestLabel?: string;
}

const HEAT_LEVEL = ["bg-muted", "bg-primary/20", "bg-primary/40", "bg-primary/65", "bg-primary"];
const defaultValueAt = (w: number, d: number) => (w * 7 + d * 13 + ((w * d) % 5) + w * d * 3) % 9;

/** Contributions heatmap bento with streak and best-day tiles; primary-token intensity. */
const BentoHeatmap = React.forwardRef<HTMLElement, BentoHeatmapProps>(
  (
    {
      weeks = 16,
      valueAt = defaultValueAt,
      dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      title = "Contributions",
      unit = "commits",
      streakLabel = "Current streak",
      streakSuffix = "still going",
      bestLabel = "Best day",
      className,
      ...props
    },
    ref
  ) => {
    let total = 0;
    let best = { w: 0, d: 0, v: -1 };
    for (let w = 0; w < weeks; w++) {
      for (let d = 0; d < 7; d++) {
        const v = valueAt(w, d);
        total += v;
        if (v > best.v) best = { w, d, v };
      }
    }
    let streak = 0;
    outer: for (let w = weeks - 1; w >= 0; w--) {
      for (let d = 6; d >= 0; d--) {
        if (valueAt(w, d) > 0) streak++;
        else break outer;
      }
    }
    const level = (v: number) => (v === 0 ? 0 : Math.min(4, 1 + Math.floor((v / 9) * 3.99)));
    return (
      <section ref={ref} className={cn("w-full max-w-2xl select-none", className)} aria-label="Activity heatmap" {...props}>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
          <div className={cn(BENTO_TILE, "overflow-x-auto p-3.5")}>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-foreground">{title}</span>
              <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">
                {total} in {weeks} weeks
              </span>
            </div>
            <div className="mt-2.5 flex gap-[3px]">
              {Array.from({ length: weeks }).map((_, w) => (
                <div key={w} className="flex shrink-0 flex-col gap-[3px]">
                  {Array.from({ length: 7 }).map((_, d) => {
                    const v = valueAt(w, d);
                    return <span key={d} title={`${dayNames[d]}, week ${w + 1}: ${v} ${unit}`} className={cn("h-3 w-3 rounded-[3px]", HEAT_LEVEL[level(v)])} />;
                  })}
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex items-center justify-end gap-1 text-[9px] text-muted-foreground">
              Less
              {HEAT_LEVEL.map((c, i) => (
                <span key={i} className={cn("h-2.5 w-2.5 rounded-[3px]", c)} />
              ))}
              More
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-1 sm:grid-rows-2">
            <div className={cn(BENTO_TILE, "flex flex-col justify-center gap-0.5 p-3.5")}>
              <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{streakLabel}</span>
              <span className="text-xl font-bold tabular-nums text-foreground">{streak} days</span>
              <span className="text-[10px] text-muted-foreground">{streakSuffix}</span>
            </div>
            <div className={cn(BENTO_TILE, "flex flex-col justify-center gap-0.5 p-3.5")}>
              <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{bestLabel}</span>
              <span className="text-xl font-bold tabular-nums text-foreground">
                {best.v} {unit}
              </span>
              <span className="text-[10px] text-muted-foreground">
                {dayNames[best.d]}, week {best.w + 1}
              </span>
            </div>
          </div>
        </div>
      </section>
    );
  }
);
BentoHeatmap.displayName = "BentoHeatmap";

export { BentoHeatmap };
