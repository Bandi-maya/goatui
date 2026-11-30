"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const num = (n: number, locale: string) => new Intl.NumberFormat(locale).format(n);
export interface PointsBalanceTileProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  points: number;
  tier: string;
  /** Next tier name. Omit at the top tier. */
  nextTier?: string;
  /** Points still needed for the next tier. */
  pointsToNext?: number;
  /** Points already earned toward the next tier, for the bar. */
  tierProgressPoints?: number;
  locale?: string;
}

/** Points balance with the current tier and progress to the next one. */
export const PointsBalanceTile = React.forwardRef<HTMLDivElement, PointsBalanceTileProps>(({ points, tier, nextTier, pointsToNext, tierProgressPoints, locale = "en-US", className, label, ...props }, ref) => {
  const hasNext = nextTier !== undefined && pointsToNext !== undefined && tierProgressPoints !== undefined;
  const total = hasNext ? tierProgressPoints + pointsToNext : 0;
  const pct = hasNext && total > 0 ? Math.round(Math.min(1, Math.max(0, tierProgressPoints / total)) * 100) : 100;
  return (
    <section ref={ref} aria-label={label ?? "Points balance"} className={cn("box-border grid w-full max-w-sm gap-3 rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-start justify-between gap-2"><div className="grid"><span className="text-xs text-muted-foreground">Points balance</span><span className="text-3xl font-bold tabular-nums text-foreground">{num(points, locale)}</span></div><span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-foreground">{tier}</span></div>
      <div className="grid gap-1.5">
        <div role="progressbar" aria-label="Progress to next tier" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${pct}%` }} /></div>
        <span className="text-xs text-muted-foreground">{hasNext ? <><strong className="tabular-nums text-foreground">{num(pointsToNext, locale)}</strong> points to {nextTier}</> : "You are at the top tier"}</span>
      </div>
    </section>
  );
});
PointsBalanceTile.displayName = "PointsBalanceTile";
