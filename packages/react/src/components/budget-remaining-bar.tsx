"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Bar } from "../lib/status-kit";

export interface BudgetRemainingBarProps {
  budget: number;
  spent: number;
  committed?: number;
  label?: string;
  currency?: string;
  locale?: string;
  className?: string;
}

/** Budget left after spend and open commitments. Turns to a warning at 85 percent used and says "over budget" when exceeded. */
function BudgetRemainingBar({ budget, spent, committed = 0, label = "Budget", currency = "USD", locale = "en-US", className }: BudgetRemainingBarProps) {
  const f = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
  const used = spent + committed;
  const left = budget - used;
  const pct = budget > 0 ? used / budget : 0;
  const over = left < 0;
  return (
    <div className={cn("w-full max-w-md text-card-foreground", className)}>
      <div className="mb-1 flex items-baseline justify-between text-sm"><span className="font-medium text-foreground">{label}</span><span className={cn("tabular-nums", over ? "text-destructive" : pct >= 0.85 ? "text-warning" : "text-muted-foreground")}>{over ? `${f(-left)} over budget` : `${f(left)} left`}</span></div>
      <Bar value={Math.min(used, budget)} max={budget || 1} tone={over ? "bad" : pct >= 0.85 ? "warn" : "ok"} label={`${label} used`} />
      <p className="mt-1 text-xs text-muted-foreground">{f(spent)} spent{committed > 0 ? `, ${f(committed)} committed` : ""} of {f(budget)}</p>
    </div>
  );
}

export { BudgetRemainingBar };
