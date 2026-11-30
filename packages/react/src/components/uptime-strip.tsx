"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type UptimeState = "up" | "degraded" | "down" | "none";
export interface UptimeDay { date: string; state: UptimeState }

export interface UptimeStripProps extends React.HTMLAttributes<HTMLDivElement> {
  days: UptimeDay[];
  /** Service name shown above the strip. */
  label?: string;
}

const color: Record<UptimeState, string> = { up: "bg-emerald-500", degraded: "bg-amber-500", down: "bg-destructive", none: "bg-muted" };
const word: Record<UptimeState, string> = { up: "Operational", degraded: "Degraded", down: "Outage", none: "No data" };

/** A row of daily status bars with the uptime percent. Focus or hover a bar to read its date and state in the caption. */
const UptimeStrip = React.forwardRef<HTMLDivElement, UptimeStripProps>(({ days, label = "API", className, ...props }, ref) => {
  const [on, setOn] = React.useState<UptimeDay | null>(null);
  const counted = days.filter((d) => d.state !== "none");
  const pct = counted.length ? ((counted.filter((d) => d.state === "up").length + counted.filter((d) => d.state === "degraded").length * 0.5) / counted.length) * 100 : 0;
  return (
    <div ref={ref} className={cn("w-[30rem] max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <div className="mb-3 flex items-baseline justify-between gap-3"><span className="text-sm font-medium text-foreground">{label}</span><span className="text-sm tabular-nums text-muted-foreground">{pct.toFixed(2)}% uptime</span></div>
      <ul className="m-0 flex h-8 list-none gap-0.5 p-0">
        {days.map((d) => (
          <li key={d.date} className="min-w-0 flex-1">
            <button type="button" aria-label={d.date + ": " + word[d.state]} onMouseEnter={() => setOn(d)} onMouseLeave={() => setOn(null)} onFocus={() => setOn(d)} onBlur={() => setOn(null)} className={cn("block h-8 w-full rounded-full transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", color[d.state])} />
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="m-0 mt-2 h-4 text-xs text-muted-foreground">{on ? on.date + " · " + word[on.state] : days.length + " days"}</p>
    </div>
  );
});
UptimeStrip.displayName = "UptimeStrip";

export { UptimeStrip };
