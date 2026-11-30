"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface FollowerGrowthCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  title?: string;
  followers: number;
  /** Net change over the period. */
  delta: number;
  period: string;
  /** Optional daily totals for the sparkline. */
  series?: number[];
  locale?: string;
}

/** Follower count with a signed delta, percent change and sparkline. */
export const FollowerGrowthCard = React.forwardRef<HTMLDivElement, FollowerGrowthCardProps>(({ title = "Followers", followers, delta, period, series, locale = "en-US", className, label, ...props }, ref) => {
  const nf = new Intl.NumberFormat(locale);
  const prev = followers - delta;
  const pct = prev > 0 ? (delta / prev) * 100 : null;
  const up = delta >= 0;
  let path = "";
  if (series && series.length > 1) {
    const lo = Math.min(...series), hi = Math.max(...series), r = hi - lo || 1;
    path = series.map((v, i) => `${i ? "L" : "M"}${(i / (series.length - 1)) * 100},${28 - ((v - lo) / r) * 26}`).join(" ");
  }
  return (
    <div ref={ref} role="group" aria-label={label ?? `${title}: ${nf.format(followers)}`} className={cn("box-border grid w-full max-w-xs gap-2 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <span className="text-xs font-medium text-muted-foreground">{title}</span>
      <span className="text-2xl font-semibold tabular-nums text-foreground">{nf.format(followers)}</span>
      <span className={cn("text-xs font-semibold tabular-nums", up ? "text-success" : "text-destructive")}>{up ? "+" : "-"}{nf.format(Math.abs(delta))}{pct !== null ? ` (${up ? "+" : "-"}${Math.abs(pct).toFixed(1)}%)` : ""} <span className="font-normal text-muted-foreground">{period}</span></span>
      {path && <svg viewBox="0 0 100 30" preserveAspectRatio="none" role="presentation" aria-hidden="true" className="h-8 w-full"><path d={path} fill="none" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className={up ? "stroke-success" : "stroke-destructive"} /></svg>}
    </div>
  );
});
FollowerGrowthCard.displayName = "FollowerGrowthCard";
