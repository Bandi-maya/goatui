"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type UptimeStatus = "up" | "degraded" | "down";

const DEFAULT_DAYS: UptimeStatus[] = Array.from({ length: 60 }, (_, i) =>
  i === 12 || i === 37 ? "down" : [4, 19, 26, 44, 51].includes(i) ? "degraded" : "up"
);

const CELL: Record<UptimeStatus, string> = {
  up: "bg-success",
  degraded: "bg-warning",
  down: "bg-destructive",
};

export interface TrackerUptimeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Daily statuses, oldest first. */
  days?: UptimeStatus[];
  /** Labels the cells, e.g. (i) => "Nov 3". Defaults to real dates. */
  dayLabel?: (index: number) => string;
  /** Per-status detail for the live readout. */
  statusText?: (status: UptimeStatus) => string;
  "aria-label": string;
}

/** Row of daily status cells with hover/focus readout and a static legend. */
const TrackerUptime = React.forwardRef<HTMLDivElement, TrackerUptimeProps>(
  (
    {
      days = DEFAULT_DAYS,
      dayLabel = (i) => new Date(Date.now() - (days.length - 1 - i) * 864e5).toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      statusText = (s) => (s === "up" ? "All systems normal" : s === "degraded" ? "Elevated errors" : "Outage"),
      className,
      ...props
    },
    ref
  ) => {
    const [hov, setHov] = React.useState<number | null>(null);
    const up = days.filter((d) => d === "up").length;
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <div className="mb-2 text-sm font-semibold text-foreground">{((up / days.length) * 100).toFixed(1)}%</div>
        <div className="flex gap-[3px]" role="img" aria-label={`${up} of ${days.length} days fully up`}>
          {days.map((d, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${dayLabel(i)}: ${d}`}
              onPointerEnter={() => setHov(i)}
              onFocus={() => setHov(i)}
              onPointerLeave={() => setHov(null)}
              className={cn("h-8 flex-1 rounded-[3px] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:transform-none", CELL[d])}
            />
          ))}
        </div>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {hov === null ? `Last ${days.length} days. Hover a cell.` : `${dayLabel(hov)} — ${statusText(days[hov])}`}
        </p>
        <div className="mt-1 flex gap-3 text-muted-foreground">
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-[2px] bg-success" />Up</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-[2px] bg-warning" />Degraded</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-[2px] bg-destructive" />Down</span>
        </div>
      </div>
    );
  }
);
TrackerUptime.displayName = "TrackerUptime";

export { TrackerUptime };
