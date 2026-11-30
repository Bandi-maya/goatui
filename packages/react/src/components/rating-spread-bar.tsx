import * as React from "react";
import { cn } from "../lib/utils";
import { StarIcon } from "./trust-icons";

export interface RatingSpreadBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Review counts from 5 stars down to 1 star. */
  counts: [number, number, number, number, number];
}

const tones = ["bg-emerald-500", "bg-lime-500", "bg-amber-400", "bg-orange-500", "bg-red-500"];

/** All five star counts in one stacked bar with the average and total beside it, and a legend of percentages. Compact where a full histogram will not fit. */
const RatingSpreadBar = React.forwardRef<HTMLDivElement, RatingSpreadBarProps>(({ counts, className, ...props }, ref) => {
  const total = counts.reduce((a, b) => a + b, 0);
  const avg = total ? counts.reduce((a, c, i) => a + c * (5 - i), 0) / total : 0;
  const pct = (c: number) => (total ? Math.round((c / total) * 100) : 0);
  const summary = total ? avg.toFixed(1) + " out of 5 from " + total + " reviews. " + counts.map((c, i) => pct(c) + "% " + (5 - i) + " star").join(", ") : "No reviews yet";
  return (
    <div ref={ref} className={cn("w-80 max-w-full", className)} {...props}>
      <div className="flex items-center gap-2 text-sm"><StarIcon className="h-4 w-4 text-amber-400" /><span className="font-semibold tabular-nums text-foreground">{total ? avg.toFixed(1) : "None"}</span><span className="text-muted-foreground tabular-nums">{total.toLocaleString("en-US")} reviews</span></div>
      <div role="img" aria-label={summary} className="mt-2 flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-muted">
        {counts.map((c, i) => c > 0 && <span key={i} className={cn("h-full first:rounded-l-full last:rounded-r-full", tones[i])} style={{ width: (c / total) * 100 + "%" }} />)}
      </div>
      <ul aria-hidden className="m-0 mt-2 flex list-none flex-wrap gap-x-3 gap-y-1 p-0 text-xs tabular-nums text-muted-foreground">
        {counts.map((c, i) => <li key={i} className="inline-flex items-center gap-1"><span className={cn("h-2 w-2 rounded-full", tones[i])} />{5 - i}★ {pct(c)}%</li>)}
      </ul>
    </div>
  );
});
RatingSpreadBar.displayName = "RatingSpreadBar";
export { RatingSpreadBar };
