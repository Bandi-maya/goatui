"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EventCountdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** When the event starts. */
  target: Date;
  title?: string;
  /** Preformatted event date line, e.g. "Fri 12 Dec, 19:00 · City Arena". */
  eventLine?: string;
  startedLabel?: string;
}

function remaining(target: Date) {
  const ms = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms % 86400000) / 3600000),
    minutes: Math.floor((ms % 3600000) / 60000),
    seconds: Math.floor((ms % 60000) / 1000),
    done: ms <= 0,
  };
}

/** Countdown to an event: day/hour/minute/second tiles ticking to the start time. */
export const EventCountdown = React.forwardRef<HTMLDivElement, EventCountdownProps>(function EventCountdown(
  { className, target, title, eventLine, startedLabel = "The event has started", ...props }, ref
) {
  const [left, setLeft] = React.useState(() => remaining(target));
  React.useEffect(() => {
    setLeft(remaining(target));
    const t = setInterval(() => setLeft(remaining(target)), 1000);
    return () => clearInterval(t);
  }, [target]);

  const tiles: { value: number; label: string }[] = [
    { value: left.days, label: "Days" },
    { value: left.hours, label: "Hours" },
    { value: left.minutes, label: "Min" },
    { value: left.seconds, label: "Sec" },
  ];

  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-center text-card-foreground", className)} {...props}>
      {title && <h3 className="text-sm font-semibold text-foreground">{title}</h3>}
      {eventLine && <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{eventLine}</p>}
      {left.done ? (
        <p className="mt-4 text-lg font-bold text-foreground">{startedLabel}</p>
      ) : (
        <div className="mt-4 grid grid-cols-4 gap-2" aria-live="off">
          {tiles.map((t) => (
            <div key={t.label} className="rounded-lg bg-muted px-2 py-3">
              <p className="text-2xl font-bold tabular-nums text-foreground">{String(t.value).padStart(2, "0")}</p>
              <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{t.label}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
});
