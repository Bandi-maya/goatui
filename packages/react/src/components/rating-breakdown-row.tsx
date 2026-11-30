"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RatingBreakdownRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Review counts for 5, 4, 3, 2 and 1 stars, in that order. */
  counts: [number, number, number, number, number];
  /** Course name. */
  course: string;
}

/** A review rating breakdown row. The average and the review count in words, then one bar per star level from five down to one with its count and share written out. */
const RatingBreakdownRow = React.forwardRef<HTMLDivElement, RatingBreakdownRowProps>(({ counts, course, className, ...props }, ref) => {
  const total = counts.reduce((a, n) => a + n, 0);
  const avg = total ? counts.reduce((a, n, i) => a + n * (5 - i), 0) / total : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <p className="text-sm font-semibold text-foreground">{course}</p>
        <p className="text-xs text-foreground"><span className="text-lg font-bold tabular-nums">{avg.toFixed(1)}</span> out of 5, {total} {total === 1 ? "review" : "reviews"}</p>
      </div>
      <ul className="mt-2 space-y-1">
        {counts.map((n, i) => {
          const share = total ? Math.round((n / total) * 100) : 0;
          return (
            <li key={i} className="flex items-center gap-2 text-xs" aria-label={`${5 - i} stars: ${n} reviews, ${share}%`}>
              <span className="w-12 shrink-0 text-foreground">{5 - i} stars</span>
              <span className="h-2.5 flex-1 overflow-hidden rounded-md bg-muted"><span className="block h-full rounded-md bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${share}%` }} /></span>
              <span className="w-16 shrink-0 text-right tabular-nums text-muted-foreground">{n} ({share}%)</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
RatingBreakdownRow.displayName = "RatingBreakdownRow";

export { RatingBreakdownRow };
