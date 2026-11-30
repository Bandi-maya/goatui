"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HabitChainRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  habit: string;
  /** One entry per day, oldest first. The last entry is today. */
  days: readonly boolean[];
  /** Longest streak so far. */
  best?: number;
  /** Shows a Mark today button while today is open. */
  onMarkToday?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A habit with its last days drawn as a chain. Done days are filled links, missed days are empty, and a line joins days that are done in a row. The streak, best streak and whether today is open are written out. */
const HabitChainRow = React.forwardRef<HTMLDivElement, HabitChainRowProps>(({ habit, days, best, onMarkToday, className, ...props }, ref) => {
  const todayOpen = days.length > 0 && !days[days.length - 1];
  let streak = 0;
  for (let i = days.length - (todayOpen ? 2 : 1); i >= 0 && days[i]; i--) streak++;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{habit}</p>
        <p className="shrink-0 text-sm tabular-nums text-foreground"><span className="font-semibold">{streak}</span> day{streak === 1 ? "" : "s"} in a row</p>
      </div>
      <ol className="mt-2 flex items-center" aria-label={`${habit}, last ${days.length} days`}>
        {days.map((d, i) => (
          <li key={i} className="flex min-w-0 flex-1 items-center" aria-label={`${days.length - 1 - i === 0 ? "Today" : `${days.length - 1 - i} days ago`}: ${d ? "done" : "missed"}`}>
            <span aria-hidden className={cn("h-0.5 flex-1", i > 0 && d && days[i - 1] ? "bg-foreground" : "bg-transparent")} />
            <span aria-hidden className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded-md border-2", d ? "border-foreground bg-foreground text-background" : "border-border", i === days.length - 1 && "ring-2 ring-foreground ring-offset-1 ring-offset-card")}>{d && <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
            <span aria-hidden className={cn("h-0.5 flex-1", i < days.length - 1 && d && days[i + 1] ? "bg-foreground" : "bg-transparent")} />
          </li>
        ))}
      </ol>
      <div className="mt-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>{best !== undefined ? `Best ${best} days` : ""}{best !== undefined && todayOpen ? ". " : ""}{todayOpen ? "Today is open." : ""}</span>
        {todayOpen && onMarkToday && <button type="button" onClick={onMarkToday} className={cn("min-h-10 shrink-0 whitespace-nowrap rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", focus)}>Mark today</button>}
      </div>
    </div>
  );
});
HabitChainRow.displayName = "HabitChainRow";

export { HabitChainRow };
