"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScreenTimeApp { id: string; name: string; minutes: number }

export interface ScreenTimeWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  apps: readonly ScreenTimeApp[];
  /** Total minutes today. Defaults to the sum of the apps. */
  totalMinutes?: number;
  /** Yesterday's total, for the comparison sentence. */
  yesterdayMinutes?: number;
}

const fmt = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`);

/** Screen time today. The total in large type, a comparison with yesterday in words, and the top apps as rows with a bar scaled to the longest and the time written. */
const ScreenTimeWidget = React.forwardRef<HTMLDivElement, ScreenTimeWidgetProps>(({ apps, totalMinutes, yesterdayMinutes, className, ...props }, ref) => {
  const total = totalMinutes ?? apps.reduce((a, x) => a + x.minutes, 0), max = Math.max(...apps.map((a) => a.minutes), 1), diff = yesterdayMinutes !== undefined ? total - yesterdayMinutes : undefined;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Screen time today</p>
      <p className="text-2xl font-semibold tabular-nums text-foreground">{fmt(total)}</p>
      {diff !== undefined && <p className="text-xs text-muted-foreground">{diff === 0 ? "Same as yesterday." : `${fmt(Math.abs(diff))} ${diff > 0 ? "more" : "less"} than yesterday.`}</p>}
      <ul className="mt-2 flex flex-col gap-1.5">{apps.map((a) => <li key={a.id}><div className="flex justify-between text-sm"><span className="truncate text-foreground">{a.name}</span><span className="shrink-0 tabular-nums text-muted-foreground">{fmt(a.minutes)}</span></div><div aria-hidden className="mt-0.5 h-1.5 overflow-hidden rounded-sm border border-foreground"><div className="h-full bg-foreground" style={{ width: `${(a.minutes / max) * 100}%` }} /></div></li>)}</ul>
    </div>
  );
});
ScreenTimeWidget.displayName = "ScreenTimeWidget";

export { ScreenTimeWidget };
