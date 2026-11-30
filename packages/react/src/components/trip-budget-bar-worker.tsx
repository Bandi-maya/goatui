"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell } from "../lib/health-utils";

export interface BudgetCategoryWorker {
  id: string;
  label: string;
  spent: number;
  /** Tailwind token class for the bar, for example bg-primary. */
  className?: string;
}

export interface TripBudgetBarPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  budget: number;
  categories: readonly BudgetCategoryWorker[];
  title?: string;
  format?: (amount: number) => string;
}

const fallback = ["bg-primary", "bg-primary/60", "bg-foreground", "bg-warning", "bg-muted-foreground"];

/** Trip spend as one stacked bar against the budget, with what is left. */
const TripBudgetBarWorker = React.forwardRef<HTMLDivElement, TripBudgetBarPropsWorker>(({ budget, categories, title = "Trip budget", format = (n) => n.toLocaleString("en-IN"), className, ...props }, ref) => {
  const spent = categories.reduce((a, c) => a + c.spent, 0);
  const left = budget - spent;
  const scale = Math.max(budget, spent);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[400px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <strong className="text-sm">{title}</strong>
        <span role="status" className={cn("text-sm tabular-nums", left < 0 && "text-destructive")}>{left >= 0 ? `${format(left)} left` : `${format(-left)} over`}</span>
      </div>
      <div role="img" aria-label={`Spent ${format(spent)} of ${format(budget)}`} className="mt-3 flex h-4 w-full overflow-hidden rounded-full bg-secondary">
        {categories.map((c, i) => (
          <i key={c.id} className={cn("h-full", c.className ?? fallback[i % fallback.length])} style={{ width: `${scale ? (c.spent / scale) * 100 : 0}%` }} />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[11px] tabular-nums text-muted-foreground">
        <span>0</span>
        <span>{format(budget)}</span>
      </div>
      <ul className="mt-2 space-y-1 text-xs">
        {categories.map((c, i) => (
          <li key={c.id} className="flex items-center justify-between">
            <span className="flex items-center gap-2"><i aria-hidden="true" className={cn("size-2.5 rounded-sm", c.className ?? fallback[i % fallback.length])} />{c.label}</span>
            <span className="tabular-nums text-muted-foreground">{format(c.spent)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});
TripBudgetBarWorker.displayName = "TripBudgetBarWorker";

export { TripBudgetBarWorker };
