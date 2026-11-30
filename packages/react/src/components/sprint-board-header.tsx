"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SprintBoardHeaderProps extends React.HTMLAttributes<HTMLElement> {
  name: string;
  /** Date range text, such as "Nov 24 to Dec 7". */
  range: string;
  done: number;
  total: number;
  /** Days left in the sprint. */
  daysLeft: number;
  /** Optional trailing actions. */
  actions?: React.ReactNode;
}

/** A sprint header: name, dates, a progress bar with done/total, and a days-left pill. */
const SprintBoardHeader = React.forwardRef<HTMLElement, SprintBoardHeaderProps>(({ name, range, done, total, daysLeft, actions, className, ...props }, ref) => {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <header ref={ref} className={cn("w-[34rem] max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1"><h2 className="m-0 min-w-0 flex-1 break-words text-base font-semibold text-foreground">{name}</h2>
        <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium tabular-nums", daysLeft <= 2 ? "bg-destructive/15 text-destructive" : "bg-muted text-foreground")}>{daysLeft} {daysLeft === 1 ? "day" : "days"} left</span>{actions}</div>
      <p className="m-0 mt-0.5 text-xs text-muted-foreground">{range}</p>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label="Sprint progress" className="mt-3 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out" style={{ width: pct + "%" }} /></div>
      <p className="m-0 mt-1.5 text-xs tabular-nums text-muted-foreground">{done} of {total} issues done, {pct}%</p>
    </header>
  );
});
SprintBoardHeader.displayName = "SprintBoardHeader";

export { SprintBoardHeader };
