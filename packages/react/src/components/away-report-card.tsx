"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AwayStats {
  doorbellRings: number;
  motionEvents: number;
  kwhUsed: number;
  daysAway: number;
}

/** While-you-were-away digest of home events. */
export interface AwayReportCardProps extends React.HTMLAttributes<HTMLDivElement> {
  periodLabel?: string;
  stats?: AwayStats;
}

const DEFAULT_STATS: AwayStats = { doorbellRings: 3, motionEvents: 12, kwhUsed: 41.5, daysAway: 5 };

export const AwayReportCard = React.forwardRef<HTMLDivElement, AwayReportCardProps>(
  function AwayReportCard(
    { className, periodLabel = "Mar 1 - 5", stats = DEFAULT_STATS, ...props },
    ref
  ) {
    const items = [
      { label: "doorbell rings", value: String(stats.doorbellRings) },
      { label: "motion events", value: String(stats.motionEvents) },
      { label: "kWh used", value: stats.kwhUsed.toLocaleString("en-IN") },
    ];
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">While you were away</h4>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {periodLabel} · {stats.daysAway} days
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-dashed border-border pt-3">
          {items.map((it) => (
            <div key={it.label} className="text-center">
              <p className="font-serif text-xl text-foreground tabular-nums">{it.value}</p>
              <p className="mt-0.5 text-[10px] leading-tight text-muted-foreground">{it.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-success">Nothing needed attention.</p>
      </div>
    );
  }
);

export default AwayReportCard;
