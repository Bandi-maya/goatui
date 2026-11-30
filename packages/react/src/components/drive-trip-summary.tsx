"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell } from "../lib/auto-utils";

export interface DriveTripStat {
  label: string;
  value: string;
}

export interface DriveTripSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  from: string;
  to: string;
  /** For example "Today, 8:10 to 9:05". */
  when?: string;
  stats: readonly DriveTripStat[];
}

/** A finished drive: route and a grid of stats. */
const DriveTripSummary = React.forwardRef<HTMLDivElement, DriveTripSummaryProps>(({ from, to, when, stats, className, ...props }, ref) => (
  <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
    <strong className="block text-sm">{from} <span aria-label="to" className="text-muted-foreground">→</span> {to}</strong>
    {when ? <span className="text-xs text-muted-foreground">{when}</span> : null}
    <dl className="mt-3 grid grid-cols-2 gap-3">
      {stats.map((s) => (
        <div key={s.label}>
          <dt className="text-xs text-muted-foreground">{s.label}</dt>
          <dd className="text-lg font-bold tabular-nums">{s.value}</dd>
        </div>
      ))}
    </dl>
  </div>
));
DriveTripSummary.displayName = "DriveTripSummary";

export { DriveTripSummary };
