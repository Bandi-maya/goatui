"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FreeBusyBlock {
  /** Start hour, fractional ok. */
  start: number;
  end: number;
}

export interface FreeBusyStripProps extends React.HTMLAttributes<HTMLDivElement> {
  busy?: FreeBusyBlock[];
  /** Window shown, in hours. Default 9-18. */
  startHour?: number;
  endHour?: number;
  /** Label before the strip, e.g. "You". */
  label?: string;
}

/** Compact free/busy strip for one person across a day window. */
export const FreeBusyStrip = React.forwardRef<HTMLDivElement, FreeBusyStripProps>(function FreeBusyStrip(
  { className, busy = [{ start: 10, end: 11 }, { start: 14, end: 15.5 }], startHour = 9, endHour = 18, label = "You", ...props }, ref
) {
  const span = endHour - startHour;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-2", className)} {...props}>
      {label && <span className="shrink-0 text-xs text-muted-foreground">{label}</span>}
      <span
        role="img"
        aria-label={`${label}: busy ${busy.map((b) => `${b.start}-${b.end}`).join(", ") || "never"} between ${startHour}:00 and ${endHour}:00`}
        className="relative h-3 min-w-0 flex-1 overflow-hidden rounded-full bg-success/30"
      >
        {busy.map((b, i) => (
          <span
            key={i}
            className="absolute top-0 h-full bg-warning/80"
            style={{ left: `${((b.start - startHour) / span) * 100}%`, width: `${((b.end - b.start) / span) * 100}%` }}
          />
        ))}
      </span>
      <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">
        {startHour}:00&ndash;{endHour}:00
      </span>
    </div>
  );
});
