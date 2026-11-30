"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakeCountdownRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** What is in the oven. */
  item: string;
  /** Seconds left. The parent keeps the clock. */
  remaining: number;
  /** Seconds the bake takes in all. */
  total: number;
}

const t = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** A bake time countdown row. The item, a timer in minutes and seconds, a progress bar and a word for the stage: In the oven, Almost done (under a minute), or Out of the oven. */
const BakeCountdownRow = React.forwardRef<HTMLDivElement, BakeCountdownRowProps>(({ item, remaining, total, className, ...props }, ref) => {
  const r = Math.max(0, Math.round(remaining));
  const pct = total > 0 ? Math.round(((total - r) / total) * 100) : 100;
  const stage = r === 0 ? "Out of the oven" : r < 60 ? "Almost done" : "In the oven";
  return (
    <div ref={ref} className={cn("rounded-md border bg-card px-3 py-2.5", r === 0 ? "border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 truncate text-sm font-semibold text-foreground">{item}</p>
        <span role="timer" aria-label={`${item} time left`} className="text-lg font-semibold tabular-nums text-foreground">{t(r)}</span>
      </div>
      <div role="progressbar" aria-label={`${item} baked`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="mt-1.5 h-2.5 rounded-sm border-2 border-foreground"><span className="block h-full bg-foreground transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} /></div>
      <p className="mt-1 text-xs font-semibold text-foreground">{stage}</p>
    </div>
  );
});
BakeCountdownRow.displayName = "BakeCountdownRow";

export { BakeCountdownRow };
