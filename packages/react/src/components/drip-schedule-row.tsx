"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DripRelease {
  /** Lesson or module released. */
  label: string;
  /** Day after enrolment it unlocks. */
  day: number;
}

export interface DripScheduleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Name of the schedule, for example Weekly unlock. */
  name: string;
  /** Releases in order. */
  releases: DripRelease[];
  /** Days since the student enrolled, to show what is already open. Supplied by the parent. */
  daysIn: number;
}

/** A drip schedule row. The schedule name, a timeline of unlock days with a solid dot once open and a hollow dot while locked, and a count in words (2 of 4 lessons open). */
const DripScheduleRow = React.forwardRef<HTMLDivElement, DripScheduleRowProps>(({ name, releases, daysIn, className, ...props }, ref) => {
  const open = releases.filter((r) => r.day <= daysIn).length;
  const next = releases.find((r) => r.day > daysIn);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{name}</p><p className="text-xs font-semibold text-foreground">{open} of {releases.length} lessons open</p></div>
      <ol className="mt-3 flex">
        {releases.map((r) => {
          const on = r.day <= daysIn;
          return (
            <li key={r.label} className="min-w-0 flex-1" aria-label={`${r.label}: day ${r.day}, ${on ? "open" : "locked"}`}>
              <div className="flex items-center"><span className={cn("h-3.5 w-3.5 shrink-0 rounded-full border-2 border-foreground", on ? "bg-foreground" : "bg-card")} /><span className={cn("h-0.5 flex-1", on ? "bg-foreground" : "bg-border")} /></div>
              <p className="mt-1 break-words pr-1 text-[11px] leading-tight text-foreground">{r.label}</p>
              <p className="text-[11px] text-muted-foreground">Day {r.day}</p>
            </li>
          );
        })}
      </ol>
      <p className="mt-2 text-xs text-muted-foreground">{next ? `Next unlock: ${next.label} in ${next.day - daysIn} ${next.day - daysIn === 1 ? "day" : "days"}` : "Everything is open"}</p>
    </div>
  );
});
DripScheduleRow.displayName = "DripScheduleRow";

export { DripScheduleRow };
