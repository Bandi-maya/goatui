"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface RatingDistributionSummaryProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  /** Counts for 5, 4, 3, 2, 1 stars in that order. */
  counts: [number, number, number, number, number];
  /** Called with the star level when a bar is pressed. */
  onFilter?: (stars: number) => void;
  /** Active star filter. */
  activeStars?: number | null;
}

/** Average rating with a bar per star level. Bars can act as filters. */
export const RatingDistributionSummary = React.forwardRef<HTMLDivElement, RatingDistributionSummaryProps>(({ counts, onFilter, activeStars, className, label, ...props }, ref) => {
  const total = counts.reduce((a, b) => a + b, 0);
  const avg = total ? counts.reduce((s, c, i) => s + c * (5 - i), 0) / total : 0;
  return (
    <div ref={ref} aria-label={label ?? `Rated ${avg.toFixed(1)} out of 5 from ${total} ratings`} className={cn("box-border flex w-full max-w-sm items-center gap-4", className)} {...props}>
      <div className="grid shrink-0 justify-items-center"><span className="text-3xl font-bold tabular-nums text-foreground">{avg.toFixed(1)}</span><span className="text-[11px] text-muted-foreground">{total.toLocaleString()} ratings</span></div>
      <ul className="m-0 grid min-w-0 flex-1 list-none gap-1 p-0">
        {counts.map((c, i) => {
          const stars = 5 - i;
          const pct = total ? Math.round((c / total) * 100) : 0;
          const row = (<><span className="w-6 shrink-0 text-right text-xs tabular-nums text-muted-foreground">{stars}</span><span className="h-2 flex-1 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-primary" style={{ width: `${pct}%` }} /></span><span className="w-9 shrink-0 text-xs tabular-nums text-muted-foreground">{pct}%</span></>);
          return <li key={stars}>{onFilter ? <button type="button" aria-pressed={activeStars === stars} aria-label={`${stars} stars, ${pct}%, ${c} ratings`} onClick={() => onFilter(stars)} className={cn("box-border flex w-full appearance-none items-center gap-2 rounded-md border-0 bg-transparent p-0.5 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", activeStars === stars && "bg-muted")}>{row}</button> : <div aria-label={`${stars} stars, ${pct}%`} className="flex items-center gap-2 p-0.5">{row}</div>}</li>;
        })}
      </ul>
    </div>
  );
});
RatingDistributionSummary.displayName = "RatingDistributionSummary";
