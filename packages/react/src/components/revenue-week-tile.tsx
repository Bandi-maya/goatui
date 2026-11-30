"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RevenueDay {
  /** Short day label, for example Mon. */
  label: string;
  /** Revenue that day. */
  amount: number;
}

export interface RevenueWeekTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Seven days of revenue. */
  days: RevenueDay[];
  /** Total of the week before, for the change line. */
  previousTotal: number;
  /** Currency symbol. */
  currency?: string;
}

/** A course revenue week tile. The week total, a bar per day with its amount written under it, the best day marked with a solid bar and a change line in words and an arrow (Up 12% on last week). */
const RevenueWeekTile = React.forwardRef<HTMLDivElement, RevenueWeekTileProps>(({ days, previousTotal, currency = "$", className, ...props }, ref) => {
  const total = days.reduce((a, d) => a + d.amount, 0);
  const max = Math.max(1, ...days.map((d) => d.amount));
  const best = days.findIndex((d) => d.amount === Math.max(...days.map((x) => x.amount)));
  const change = previousTotal > 0 ? Math.round(((total - previousTotal) / previousTotal) * 100) : 0;
  const word = change === 0 ? "Same as last week" : change > 0 ? `Up ${change}% on last week` : `Down ${-change}% on last week`;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border-2 border-border bg-card p-4", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Revenue this week</p>
      <p className="mt-1 text-3xl font-bold tabular-nums text-foreground">{currency}{total.toLocaleString("en-US")}</p>
      <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">
        {change !== 0 && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={change > 0 ? "M10 16V4M5 9l5-5 5 5" : "M10 4v12M5 11l5 5 5-5"} /></svg>}{word}
      </p>
      <ul className="mt-3 flex h-24 items-end gap-1.5">
        {days.map((d, i) => (
          <li key={d.label} className="flex h-full min-w-0 flex-1 flex-col justify-end" aria-label={`${d.label}: ${currency}${d.amount}${i === best ? ", best day" : ""}`}>
            <div className={cn("w-full rounded-md transition-[height] duration-200 ease-out", i === best ? "bg-foreground" : "border-2 border-foreground bg-card")} style={{ height: `${Math.max(6, (d.amount / max) * 100)}%` }} />
          </li>
        ))}
      </ul>
      <ul className="mt-1 flex gap-1.5 text-center text-[11px] text-muted-foreground">
        {days.map((d, i) => <li key={d.label} className={cn("min-w-0 flex-1", i === best && "font-semibold text-foreground")}><span className="block">{d.label}</span><span className="block tabular-nums">{d.amount}</span></li>)}
      </ul>
      <p className="mt-2 text-xs text-muted-foreground">Solid bar is the best day.</p>
    </div>
  );
});
RevenueWeekTile.displayName = "RevenueWeekTile";

export { RevenueWeekTile };
