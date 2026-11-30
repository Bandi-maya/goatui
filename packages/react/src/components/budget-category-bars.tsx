"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface BudgetCategory {
  id: string;
  label: string;
  spent: number;
  limit: number;
  /** Data-driven bar tint, e.g. "hsl(221 83% 53%)". */
  tint?: string;
}

export interface BudgetCategoryBarsProps extends React.HTMLAttributes<HTMLDivElement> {
  categories?: BudgetCategory[];
  currency?: string;
  monthLabel?: string;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_CATEGORIES: BudgetCategory[] = [
  { id: "food", label: "Food", spent: 320, limit: 400, tint: "hsl(221 83% 53%)" },
  { id: "transport", label: "Transport", spent: 140, limit: 150, tint: "hsl(160 84% 39%)" },
  { id: "fun", label: "Fun", spent: 210, limit: 200, tint: "hsl(38 92% 50%)" },
  { id: "bills", label: "Bills", spent: 480, limit: 600, tint: "hsl(240 30% 55%)" },
];

/** Budget bars per category with over-limit warning state. */
const BudgetCategoryBars = React.forwardRef<HTMLDivElement, BudgetCategoryBarsProps>(
  ({ categories = DEFAULT_CATEGORIES, currency = "$", monthLabel = "November", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const over = categories.filter((c) => c.spent > c.limit).length;

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-bold">Budgets</h3>
          <span className="text-xs text-muted-foreground">{monthLabel}</span>
        </div>
        <ul className="grid gap-3.5">
          {categories.map((c, i) => {
            const pct = Math.min(1, c.spent / c.limit);
            const isOver = c.spent > c.limit;
            return (
              <li key={c.id}>
                <div className="mb-1 flex items-baseline justify-between text-sm">
                  <span className="font-semibold">{c.label}</span>
                  <span className={cn("text-xs tabular-nums", isOver ? "font-bold text-destructive" : "text-muted-foreground")}>
                    {currency}
                    {c.spent.toFixed(0)} of {currency}
                    {c.limit.toFixed(0)}
                    {isOver ? " · over" : ""}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted" role="meter" aria-label={`${c.label} budget`} aria-valuemin={0} aria-valuemax={c.limit} aria-valuenow={c.spent}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct * 100}%` }}
                    transition={reduce ? { duration: 0 } : { ...SPRING, delay: i * 0.05 }}
                    className={cn("h-full rounded-full", isOver && "!bg-destructive")}
                    style={{ backgroundColor: isOver ? undefined : c.tint }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
        {over > 0 ? <p className="mt-3 rounded-lg bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive">{over} {over === 1 ? "category is" : "categories are"} over budget</p> : null}
      </div>
    );
  }
);
BudgetCategoryBars.displayName = "BudgetCategoryBars";

export { BudgetCategoryBars };
