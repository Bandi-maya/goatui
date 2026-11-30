"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface GoalProgressTileProps extends Omit<LoaderBaseProps, "children" | "title"> {
  title: string;
  current: number;
  target: number;
  /** Unit suffix, for example "signups". */
  unit?: string;
  /** Days left in the period. Pace is judged against daysTotal. */
  daysLeft?: number;
  daysTotal?: number;
  locale?: string;
}

/** Goal tile with percent, remaining amount and an on-track or behind pace tag. */
export const GoalProgressTile = React.forwardRef<HTMLDivElement, GoalProgressTileProps>(({ title, current, target, unit = "", daysLeft, daysTotal, locale = "en-US", className, label, ...props }, ref) => {
  const nf = new Intl.NumberFormat(locale);
  const pct = target > 0 ? (current / target) * 100 : 0;
  const hit = current >= target;
  let pace: "on track" | "behind" | null = null;
  if (!hit && daysLeft !== undefined && daysTotal) pace = pct >= ((daysTotal - daysLeft) / daysTotal) * 100 ? "on track" : "behind";
  return (
    <div ref={ref} role="group" aria-label={label ?? title} className={cn("box-border grid w-full max-w-xs gap-2 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-start justify-between gap-2"><span className="text-xs font-medium text-muted-foreground">{title}</span>{hit ? <span className="rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-semibold text-success">Goal met</span> : pace && <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", pace === "behind" ? "bg-destructive/15 text-destructive" : "bg-success/15 text-success")}>{pace === "behind" ? "Behind" : "On track"}</span>}</div>
      <p className="m-0 text-2xl font-semibold tabular-nums text-foreground">{nf.format(current)}<span className="text-sm font-normal text-muted-foreground"> / {nf.format(target)}{unit ? ` ${unit}` : ""}</span></p>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100, Math.round(pct))} aria-label={`${title} progress`} className="h-2 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", hit ? "bg-success" : "bg-primary")} style={{ width: `${Math.min(100, pct)}%` }} /></div>
      <p className="m-0 text-[11px] tabular-nums text-muted-foreground">{Math.round(pct)}%{!hit ? `, ${nf.format(target - current)} to go` : ""}{daysLeft !== undefined ? `, ${daysLeft} ${daysLeft === 1 ? "day" : "days"} left` : ""}</p>
    </div>
  );
});
GoalProgressTile.displayName = "GoalProgressTile";
