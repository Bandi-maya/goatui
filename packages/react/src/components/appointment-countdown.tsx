"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AppointmentCountdownProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Appointment time. */
  target: Date | number;
  /** Label above the countdown. */
  label?: string;
  /** Current time, injectable for tests and previews. When set the countdown does not tick. */
  now?: Date | number;
}

/** Split a duration in milliseconds into days, hours, minutes and seconds. Negative values clamp to zero. */
export function splitDuration(ms: number) { const s = Math.max(Math.floor(ms / 1000), 0); return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 }; }

/** A countdown to an appointment in four cells (days, hours, minutes, seconds). It ticks each second, shows "Starting now" at zero, and announces only the minute for screen readers. */
const AppointmentCountdown = React.forwardRef<HTMLDivElement, AppointmentCountdownProps>(({ target, label = "Your appointment starts in", now, className, ...props }, ref) => {
  const t = typeof target === "number" ? target : target.getTime();
  const fixed = now === undefined ? undefined : typeof now === "number" ? now : now.getTime();
  const [tick, setTick] = React.useState(() => fixed ?? Date.now());
  React.useEffect(() => { if (fixed !== undefined) return; const id = setInterval(() => setTick(Date.now()), 1000); return () => clearInterval(id); }, [fixed]);
  const d = splitDuration(t - (fixed ?? tick));
  const over = t - (fixed ?? tick) <= 0;
  const cells: [string, number][] = [["days", d.days], ["hours", d.hours], ["min", d.minutes], ["sec", d.seconds]];
  return (
    <div ref={ref} className={cn("w-80 max-w-full rounded-2xl border border-border bg-card p-4 text-center", className)} {...props}>
      <p className="m-0 text-sm text-muted-foreground">{over ? "Your appointment" : label}</p>
      {over ? <p role="status" className="m-0 mt-1 text-2xl font-semibold text-foreground">Starting now</p> : (
        <><p className="sr-only" aria-live="polite">{d.days} days, {d.hours} hours, {d.minutes} minutes</p>
          <div aria-hidden className="mt-2 grid grid-cols-4 gap-2">{cells.map(([k, v]) => <div key={k} className="rounded-2xl bg-muted py-2"><div className="text-2xl font-semibold tabular-nums leading-7 text-foreground">{String(v).padStart(2, "0")}</div><div className="text-[11px] uppercase tracking-wide text-muted-foreground">{k}</div></div>)}</div></>
      )}
    </div>
  );
});
AppointmentCountdown.displayName = "AppointmentCountdown";

export { AppointmentCountdown };
