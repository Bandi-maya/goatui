"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StarIcon } from "./trust-icons";

export interface ReviewSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Review counts for 5, 4, 3, 2 and 1 stars, in that order. */
  counts: [number, number, number, number, number];
  /** Controlled selected star filter, or null. */
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (stars: number | null) => void;
}

/** A review summary: average score, stars, total, and a five-row histogram. Each row is a toggle that filters by that star count. */
const ReviewSummary = React.forwardRef<HTMLDivElement, ReviewSummaryProps>(({ counts, value, defaultValue = null, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<number | null>(defaultValue);
  const sel = value !== undefined ? value : inner;
  const total = counts.reduce((a, b) => a + b, 0);
  const avg = total ? counts.reduce((a, c, i) => a + c * (5 - i), 0) / total : 0;
  const max = Math.max(...counts, 1);
  const pick = (s: number) => { const n = sel === s ? null : s; if (value === undefined) setInner(n); onValueChange?.(n); };
  return (
    <div ref={ref} className={cn("w-[28rem] max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center gap-4">
        <div className="shrink-0 text-center"><p className="m-0 text-4xl font-semibold tabular-nums text-foreground">{avg.toFixed(1)}</p>
          <div role="img" aria-label={"Average " + avg.toFixed(1) + " out of 5"} className="mt-1 flex justify-center gap-0.5">{[1, 2, 3, 4, 5].map((n) => <StarIcon key={n} className={cn("h-4 w-4", avg >= n - 0.25 ? "text-amber-500" : "text-muted-foreground/30")} />)}</div>
          <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{total.toLocaleString("en-US")} reviews</p></div>
        <ul className="m-0 min-w-0 flex-1 list-none p-0">
          {counts.map((c, i) => { const stars = 5 - i; const on = sel === stars; return (
            <li key={stars}><button type="button" aria-pressed={on} aria-label={stars + " stars, " + c + " reviews"} onClick={() => pick(stars)} className={cn("flex h-11 w-full items-center gap-2 rounded-full px-2 text-xs tabular-nums transition-[background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-muted" : "[@media(hover:hover)]:hover:bg-muted/60")}>
              <span className="w-3 text-right text-foreground">{stars}</span>
              <span className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-amber-500 transition-[width] duration-300 ease-out" style={{ width: (c / max) * 100 + "%" }} /></span>
              <span className="w-9 text-right text-muted-foreground">{total ? Math.round((c / total) * 100) : 0}%</span>
            </button></li>
          ); })}
        </ul>
      </div>
    </div>
  );
});
ReviewSummary.displayName = "ReviewSummary";

export { ReviewSummary };
