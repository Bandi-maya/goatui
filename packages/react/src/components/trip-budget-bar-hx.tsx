"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TripBudgetBarPropsHx extends Base {
  /** Spent amount, a plain number. */
  spent: number;
  /** Budget amount, a plain number. */
  budget: number;
  /** Currency symbol, for example "$". */
  currency?: string;
}

/** Trip budget bar with spent, left and an Over budget word when spent is above the budget. */
export const TripBudgetBarHx = React.forwardRef<HTMLDivElement, TripBudgetBarPropsHx>(({ spent, budget, currency = "$", className, label, ...props }, ref) => {
  const pct = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
  const over = spent > budget;
  const fmt = (n: number) => `${currency}${Math.round(n).toLocaleString("en-US")}`;
  return (
    <div ref={ref} role="meter" aria-valuemin={0} aria-valuemax={budget} aria-valuenow={Math.min(spent, budget)} aria-valuetext={`${fmt(spent)} of ${fmt(budget)}${over ? ", over budget" : ""}`} aria-label={label ?? "Trip budget"} className={cn("box-border w-full max-w-md rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><span className="text-sm font-semibold text-foreground">{label ?? "Budget"}</span><span className="text-sm font-bold tabular-nums text-foreground">{fmt(spent)} <span className="text-xs font-medium text-muted-foreground">of {fmt(budget)}</span></span></div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" aria-hidden><div className={cn("h-full rounded-full", over ? "bg-destructive" : "bg-primary")} style={{ width: `${pct}%` }} /></div>
      <p className={cn("m-0 mt-1 text-xs tabular-nums", over ? "font-semibold text-destructive" : "text-muted-foreground")}>{over ? `Over budget by ${fmt(spent - budget)}` : `${fmt(budget - spent)} left`}</p>
    </div>
  );
});
TripBudgetBarHx.displayName = "TripBudgetBarHx";
