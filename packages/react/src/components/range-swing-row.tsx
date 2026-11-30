"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RangeSwingClub {
  id: string;
  /** Club as written, for example 7 iron. */
  club: string;
  /** Swings with this club, from the parent. */
  swings: number;
}

export interface RangeSwingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Swings per club. */
  clubs: RangeSwingClub[];
  /** Session length in minutes. */
  minutes: number;
}

/** A swing session row. A bar per club sized against the club with most swings, the count in numbers, and a line with the total swings and the minutes. Counts come from the parent, nothing is scored. */
const RangeSwingRow = React.forwardRef<HTMLDivElement, RangeSwingRowProps>(({ clubs, minutes, className, ...props }, ref) => {
  const total = clubs.reduce((s, c) => s + c.swings, 0);
  const big = Math.max(1, ...clubs.map((c) => c.swings));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {clubs.map((c) => (
          <li key={c.id}>
            <div className="flex items-baseline justify-between gap-2"><span className="text-sm font-semibold text-foreground">{c.club}</span><span className="text-xs text-foreground">{c.swings}</span></div>
            <div aria-hidden className="mt-1 h-2 w-full overflow-hidden rounded-sm border border-foreground"><div className="h-full bg-foreground transition-all duration-200 ease-out" style={{ width: `${(c.swings / big) * 100}%` }} /></div>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{total} swings in {minutes} min</p>
    </div>
  );
});
RangeSwingRow.displayName = "RangeSwingRow";

export { RangeSwingRow };
