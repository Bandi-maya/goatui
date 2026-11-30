"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VitalsTileProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  /** e.g. "Heart rate". */
  label: string;
  value: string;
  unit?: string;
  /** Delta vs the previous reading, e.g. "-3 bpm". */
  delta?: string;
  trend?: "up" | "down" | "stable";
  /** Whether the trend direction is clinically good; colours the delta. */
  trendGood?: boolean;
  /** Recent readings; drawn as a mini sparkline. */
  points?: number[];
}

const TrendGlyph = ({ trend }: { trend: "up" | "down" | "stable" }) => {
  if (trend === "stable") {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        <path d="M4 12h16" />
      </svg>
    );
  }
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      {trend === "up" ? <path d="M12 5l8 14H4z" /> : <path d="M12 19L4 5h16z" />}
    </svg>
  );
};

/** Vitals tile: current reading, unit, trend delta and an optional mini sparkline. */
const VitalsTile = React.forwardRef<HTMLElement, VitalsTileProps>(
  ({ className, "aria-label": ariaLabel, label, value, unit, delta, trend = "stable", trendGood, points = [], ...props }, ref) => {
    const path = React.useMemo(() => {
      if (points.length < 2) return "";
      const min = Math.min(...points);
      const max = Math.max(...points);
      const span = max - min || 1;
      return points.map((p, i) => `${((i / (points.length - 1)) * 48).toFixed(1)},${(16 - ((p - min) / span) * 16).toFixed(1)}`).join(" ");
    }, [points]);
    const good = trendGood ?? trend === "stable";
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-xs px-4 py-8 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</p>
              {path && (
                <svg width="48" height="16" viewBox="0 0 48 16" aria-hidden className="shrink-0 text-muted-foreground">
                  <polyline points={path} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-foreground">
              {value}
              {unit && <span className="ml-1 text-sm font-normal text-muted-foreground">{unit}</span>}
            </p>
            {delta && (
              <p
                className={cn(
                  "mt-1 inline-flex items-center gap-1 text-xs font-medium tabular-nums",
                  trend === "stable" ? "text-muted-foreground" : good ? "text-success" : "text-warning"
                )}
              >
                <TrendGlyph trend={trend} />
                {delta}
                <span className="sr-only">({trend})</span>
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }
);
VitalsTile.displayName = "VitalsTile";

export { VitalsTile };
