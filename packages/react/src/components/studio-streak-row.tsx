"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioWeek {
  id: string;
  /** Week label, for example 7 Oct. */
  label: string;
  /** True when the member attended a class that week, false when not, left out for a week to come. */
  attended?: boolean;
}

export interface StudioStreakRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weeks in order, oldest first. */
  weeks: StudioWeek[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** An attendance streak row. One cell per week, a tick when a class was attended, a dash when missed and an empty cell for a week to come, and a line that counts the weeks in a row up to the latest week with a record and the weeks attended in all. Weeks are props. */
const StudioStreakRow = React.forwardRef<HTMLDivElement, StudioStreakRowProps>(({ weeks, className, ...props }, ref) => {
  const done = weeks.filter((w) => w.attended !== undefined);
  let run = 0;
  for (let i = done.length - 1; i >= 0 && done[i].attended; i--) run++;
  const total = done.filter((w) => w.attended).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="grid grid-cols-6 gap-1">
        {weeks.map((w) => (
          <li key={w.id} className={cn("flex min-h-10 flex-col items-center justify-center rounded-md border-2 p-1 text-center", w.attended ? "border-foreground bg-foreground text-background" : w.attended === false ? "border-border bg-card text-foreground" : "border-dashed border-border bg-card text-muted-foreground")}>
            <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{w.attended ? <path d="M4 10.5l4 4 8-9" /> : w.attended === false ? <path d="M6 10h8" /> : null}</svg>
            <span className="text-[10px] leading-tight">{w.label}</span>
            <span className="sr-only">{w.attended ? "attended" : w.attended === false ? "missed" : "to come"}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{run === 0 ? "No weeks in a row" : `${plural(run, "week")} in a row`}, {total} attended in all</p>
    </div>
  );
});
StudioStreakRow.displayName = "StudioStreakRow";

export { StudioStreakRow };
