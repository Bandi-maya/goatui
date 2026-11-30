"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface BookLimitPerPersonRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  book?: string;
  limit?: number;
  count?: number;
  onCountChange?: (count: number) => void;
}

/** Book limit per person row: a title with a per person cap and a stepper that stops at the cap. */
export const BookLimitPerPersonRow = React.forwardRef<HTMLDivElement, BookLimitPerPersonRowProps>(function BookLimitPerPersonRow(
  { className, book = "Signed hardback", limit = 3, count = 1, onCountChange, ...props }, ref
) {
  const [n, setN] = React.useState(count);
  const set = (v: number) => { setN(v); onCountChange?.(v); };
  const atLimit = n >= limit;
  const btn = cn("h-7 w-7 rounded-md border border-border bg-background text-sm text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none disabled:opacity-50", FOCUS_RING);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{book}</p>
        <p className={cn("text-xs tabular-nums", atLimit ? "text-warning" : "text-muted-foreground")}>{atLimit ? `Limit of ${limit} reached` : `Limit ${limit} per person`}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button type="button" aria-label="Fewer copies" disabled={n <= 0} onClick={() => set(n - 1)} className={btn}>-</button>
        <span className="min-w-4 text-center text-sm font-semibold tabular-nums text-foreground">{n}</span>
        <button type="button" aria-label="More copies" disabled={atLimit} onClick={() => set(n + 1)} className={btn}>+</button>
      </div>
    </div>
  );
});
