"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GlassCountPourSizeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  pour?: string;
  count?: number;
  onCountChange?: (count: number) => void;
}

/** Glass count and pour size row: the pour size with a stepper for how many glasses. */
export const GlassCountPourSizeRow = React.forwardRef<HTMLDivElement, GlassCountPourSizeRowProps>(function GlassCountPourSizeRow(
  { className, pour = "50 ml tasting pour", count = 4, onCountChange, ...props }, ref
) {
  const [n, setN] = React.useState(count);
  const set = (v: number) => { setN(v); onCountChange?.(v); };
  const btn = cn("h-7 w-7 rounded-md border border-border bg-background text-sm text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none disabled:opacity-50", FOCUS_RING);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{pour}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{n} {n === 1 ? "glass" : "glasses"}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button type="button" aria-label="Fewer glasses" disabled={n <= 1} onClick={() => set(n - 1)} className={btn}>-</button>
        <span className="min-w-4 text-center text-sm font-semibold tabular-nums text-foreground">{n}</span>
        <button type="button" aria-label="More glasses" onClick={() => set(n + 1)} className={btn}>+</button>
      </div>
    </div>
  );
});
