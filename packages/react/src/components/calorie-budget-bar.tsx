"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CalorieBudgetBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Daily budget in kcal. */
  budget: number;
  /** Eaten so far. */
  eaten: number;
  /** Burned through activity, adds to the budget. */
  burned?: number;
}

/** A daily calorie budget. The bar fills with what is eaten, the middle line is the base budget, and the sentence says how many kcal are left or over. Burned calories widen the budget and are listed. */
const CalorieBudgetBar = React.forwardRef<HTMLDivElement, CalorieBudgetBarProps>(({ budget, eaten, burned = 0, className, ...props }, ref) => {
  const allowed = budget + burned, left = allowed - eaten, over = left < 0, scale = Math.max(allowed, eaten) * 1.02;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><p className="text-sm font-semibold text-foreground">Calories</p><p aria-live="polite" className="text-sm text-foreground"><span className="text-xl font-semibold tabular-nums">{Math.abs(left)}</span> kcal {over ? "over" : "left"}{over && <span aria-hidden> !</span>}</p></div>
      <div role="progressbar" aria-label="Calories eaten" aria-valuemin={0} aria-valuemax={allowed} aria-valuenow={Math.min(eaten, allowed)} aria-valuetext={`${eaten} of ${allowed} kcal`} className="relative mt-2 h-4 rounded-[3px] border-2 border-foreground">
        <div style={{ width: `${Math.min(100, (eaten / scale) * 100)}%` }} className="h-full bg-foreground" />
        <span aria-hidden style={{ left: `${(budget / scale) * 100}%` }} className="absolute -inset-y-1.5 border-l-2 border-dashed border-foreground" />
        {burned > 0 && <span aria-hidden style={{ left: `${(allowed / scale) * 100}%` }} className="absolute -inset-y-1.5 border-l-2 border-foreground" />}
      </div>
      <dl className="mt-2 grid grid-cols-3 gap-2 text-xs"><div><dt className="text-muted-foreground">Budget</dt><dd className="font-semibold tabular-nums text-foreground">{budget}</dd></div><div><dt className="text-muted-foreground">Eaten</dt><dd className="font-semibold tabular-nums text-foreground">{eaten}</dd></div><div><dt className="text-muted-foreground">Burned</dt><dd className="font-semibold tabular-nums text-foreground">+{burned}</dd></div></dl>
    </div>
  );
});
CalorieBudgetBar.displayName = "CalorieBudgetBar";

export { CalorieBudgetBar };
