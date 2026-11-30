"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface RatingBreakdownWidgetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Counts for 1 to 5 stars, in that order. */
  counts: readonly [number, number, number, number, number];
  /** Star filter, 1 to 5, or null for none. */
  filter?: number | null;
  defaultFilter?: number | null;
  onFilterChange?: (stars: number | null) => void;
}

/** Average rating with a five-row histogram. Pressing a row filters to that star count, and pressing it again clears it. */
const RatingBreakdownWidget = React.forwardRef<HTMLDivElement, RatingBreakdownWidgetProps>(({ counts, filter, defaultFilter = null, onFilterChange, className, ...props }, ref) => {
  const [f, setF] = useControllable<number | null>(filter, defaultFilter, onFilterChange);
  const total = counts.reduce((a, b) => a + b, 0);
  const avg = total ? counts.reduce((s, c, i) => s + c * (i + 1), 0) / total : 0;
  const max = Math.max(...counts, 1);
  return (
    <div ref={ref} className={cn("flex gap-4 rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex w-20 shrink-0 flex-col items-center justify-center"><p className="text-4xl font-semibold tabular-nums text-foreground">{avg.toFixed(1)}</p><p className="text-xs tabular-nums text-muted-foreground">{total.toLocaleString()} ratings</p></div>
      <ul className="flex flex-1 flex-col gap-1">
        {[5, 4, 3, 2, 1].map((s) => (
          <li key={s}>
            <button type="button" aria-pressed={f === s} aria-label={`${s} stars, ${counts[s - 1]} ratings`} onClick={() => setF(f === s ? null : s)} className={cn("flex h-7 w-full items-center gap-2 rounded-md px-1 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", f != null && f !== s && "opacity-40")}>
              <span className="w-3 tabular-nums text-muted-foreground">{s}</span>
              <span aria-hidden className="h-2 flex-1 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-primary" style={{ width: `${(counts[s - 1] / max) * 100}%` }} /></span>
              <span className="w-10 text-right tabular-nums text-muted-foreground">{counts[s - 1]}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
});
RatingBreakdownWidget.displayName = "RatingBreakdownWidget";

export { RatingBreakdownWidget };
