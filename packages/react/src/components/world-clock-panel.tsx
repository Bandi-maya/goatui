"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface ClockZone {
  id: string;
  /** City or label. */
  label: string;
  /** IANA zone, for example "Asia/Kolkata". */
  timeZone: string;
}

export interface WorldClockPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  zones: readonly ClockZone[];
  /** Fixed time to show instead of the live clock. Useful for tests and screenshots. */
  now?: Date;
  hour12?: boolean;
  defaultHour12?: boolean;
  onHour12Change?: (v: boolean) => void;
}

/** Clocks for several cities. Ticks each second, shows the day offset, marks night hours, and flips between 12 and 24 hour. */
const WorldClockPanel = React.forwardRef<HTMLDivElement, WorldClockPanelProps>(({ zones, now, hour12, defaultHour12 = false, onHour12Change, className, ...props }, ref) => {
  const [h12, setH12] = useControllable(hour12, defaultHour12, onHour12Change);
  const [tick, setTick] = React.useState(() => now ?? new Date());
  React.useEffect(() => {
    if (now) { setTick(now); return; }
    const t = setInterval(() => setTick(new Date()), 1000);
    return () => clearInterval(t);
  }, [now]);
  const parts = (tz: string) => {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "numeric", hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(tick);
    const g = (t: string) => Number(f.find((p) => p.type === t)?.value);
    return { hour: g("hour"), day: Date.UTC(g("year"), g("month") - 1, g("day")) };
  };
  const base = zones[0] ? parts(zones[0].timeZone).day : 0;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <p className="text-sm font-medium text-foreground">World clock</p>
        <button type="button" aria-pressed={h12} onClick={() => setH12(!h12)} className="h-9 rounded-md border border-border px-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{h12 ? "12 hour" : "24 hour"}</button>
      </div>
      <ul className="divide-y divide-border">
        {zones.map((z) => {
          const p = parts(z.timeZone);
          const off = Math.round((p.day - base) / 86400000);
          const night = p.hour < 6 || p.hour >= 20;
          const time = new Intl.DateTimeFormat("en-US", { timeZone: z.timeZone, hour: "2-digit", minute: "2-digit", hour12: h12, hourCycle: h12 ? "h12" : "h23" }).format(tick);
          return (
            <li key={z.id} className="flex min-h-12 items-center gap-3 px-3 py-2">
              <span role="img" aria-label={night ? "Night" : "Day"} className={cn("h-3 w-3 shrink-0 rounded-full border", night ? "border-foreground bg-foreground" : "border-border bg-background")} />
              <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-foreground">{z.label}</span><span className="block text-xs text-muted-foreground">{off === 0 ? "Same day" : off > 0 ? "Tomorrow" : "Yesterday"}</span></span>
              <time className="font-mono text-lg tabular-nums text-foreground">{time}</time>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
WorldClockPanel.displayName = "WorldClockPanel";

export { WorldClockPanel };
