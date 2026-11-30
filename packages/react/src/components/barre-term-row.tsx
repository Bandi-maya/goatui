"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarreTermRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weeks in the term. */
  weeks: number;
  /** Current week, from 1. Zero or below before the term starts. Supplied by the parent. */
  current: number;
  /** Week numbers with no classes. */
  holidays?: number[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A term progress row. One segment per week, solid for past weeks, a thick ring for the current week, outlined for weeks to come and dashed with a dash for holiday weeks, and the count in words (Week 5 of 10, 4 class weeks left). The current week is a prop from the parent, nothing is scheduled. */
const BarreTermRow = React.forwardRef<HTMLDivElement, BarreTermRowProps>(({ weeks, current, holidays = [], className, ...props }, ref) => {
  const all = Array.from({ length: Math.max(0, weeks) }, (_, i) => i + 1);
  const left = all.filter((w) => w > current && !holidays.includes(w)).length;
  const here = holidays.includes(current);
  const text = current < 1 ? `Term not started, ${plural(left, "class week")}` : `Week ${current} of ${weeks}${here ? ", holiday week" : ""}, ${plural(left, "class week")} left`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div role="meter" aria-label="Term progress" aria-valuemin={0} aria-valuemax={weeks} aria-valuenow={Math.min(Math.max(current, 0), weeks)} className="flex gap-1">
        {all.map((w) => { const hol = holidays.includes(w); return (
          <span key={w} aria-label={`Week ${w}${hol ? ", holiday" : ""}`} className={cn("flex h-5 flex-1 items-center justify-center rounded-md border-2 text-xs font-semibold text-foreground", hol ? "border-dashed border-border" : w < current ? "border-foreground bg-foreground" : w === current ? "border-primary border-4 bg-card" : "border-border bg-card")}>{hol ? "-" : null}</span>); })}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{text}</p>
    </div>
  );
});
BarreTermRow.displayName = "BarreTermRow";

export { BarreTermRow };
