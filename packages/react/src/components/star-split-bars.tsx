"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StarSplitBarsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Rating counts from 5 stars down to 1 star, five numbers. */
  counts: readonly [number, number, number, number, number];
}

/** A course rating breakdown. The average and total up top, then a bar per star level with the count and percent as text. The top level is marked Most common. Bars ease in and stay still with reduced motion. */
const StarSplitBars = React.forwardRef<HTMLDivElement, StarSplitBarsProps>(({ counts, className, ...props }, ref) => {
  const total = counts.reduce((a, b) => a + b, 0);
  const avg = total ? counts.reduce((a, n, i) => a + n * (5 - i), 0) / total : 0;
  const top = counts.indexOf(Math.max(...counts));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-3xl font-semibold tabular-nums text-foreground">{avg.toFixed(1)}<span className="ml-2 text-sm font-normal text-muted-foreground">out of 5, {total.toLocaleString("en-US")} ratings</span></p>
      <ul className="mt-3 flex flex-col gap-1.5">
        {counts.map((n, i) => {
          const pct = total ? Math.round((n / total) * 100) : 0;
          return (
            <li key={i} className="flex items-center gap-2 text-xs text-foreground">
              <span className="w-12 shrink-0 font-semibold">{5 - i} {5 - i === 1 ? "star" : "stars"}</span>
              <span aria-hidden className="h-3 flex-1 rounded-sm border-2 border-foreground"><span className={cn("block h-full transition-[width] duration-200 ease-out motion-reduce:transition-none", i === top ? "bg-foreground" : "bg-muted-foreground")} style={{ width: `${pct}%` }} /></span>
              <span className="w-24 shrink-0 text-right tabular-nums">{n.toLocaleString("en-US")}, {pct}%{i === top && total > 0 ? " Top" : ""}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
StarSplitBars.displayName = "StarSplitBars";

export { StarSplitBars };
