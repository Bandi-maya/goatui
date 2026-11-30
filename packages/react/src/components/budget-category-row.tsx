"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BudgetCategoryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  category: string;
  /** Amount planned. */
  planned: number;
  /** Amount spent or paid so far. */
  spent: number;
  currency?: string;
}

/** A budget category bar row. The category, a bar of spent against planned, and a line in words: N left, On budget or Over by N. Over budget turns the bar dashed with a mark at the planned point, so it never rests on colour. */
const BudgetCategoryRow = React.forwardRef<HTMLDivElement, BudgetCategoryRowProps>(({ category, planned, spent, currency = "$", className, ...props }, ref) => {
  const m = (n: number) => `${currency}${Math.round(n).toLocaleString("en-US")}`;
  const over = spent > planned;
  const pct = planned > 0 ? Math.min(100, (spent / planned) * 100) : 100;
  const note = over ? `Over by ${m(spent - planned)}` : spent === planned ? "On budget" : `${m(planned - spent)} left`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{category}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{m(spent)} of {m(planned)}</p>
      </div>
      <div role="progressbar" aria-label={`${category} spent`} aria-valuemin={0} aria-valuemax={planned} aria-valuenow={Math.min(spent, planned)} aria-valuetext={note} className={cn("relative mt-2 h-3 overflow-hidden rounded-sm border bg-muted", over ? "border-dashed border-foreground" : "border-border")}>
        <div className="h-full bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${pct}%` }} />
        {over && <span aria-hidden className="absolute inset-y-0 right-1 w-0.5 bg-background" />}
      </div>
      <p role="status" className={cn("mt-1 text-xs font-semibold", over ? "text-foreground underline decoration-dashed underline-offset-2" : "text-muted-foreground")}>{note}</p>
    </div>
  );
});
BudgetCategoryRow.displayName = "BudgetCategoryRow";

export { BudgetCategoryRow };
