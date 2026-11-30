"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BudgetCategory {
  label: string;
  amount: number;
}

export interface TripBudgetBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  currency?: string;
  /** Planned total; categories should sum to it. */
  total: number;
  categories: BudgetCategory[];
}

const SHADES = [100, 65, 40, 20, 10];

/** Trip budget split: stacked category bar with a legend of amounts. */
const TripBudgetBar = React.forwardRef<HTMLElement, TripBudgetBarProps>(
  ({ className, "aria-label": ariaLabel, title = "Trip budget", currency = "₹", total, categories, ...props }, ref) => {
    const sum = categories.reduce((s, c) => s + c.amount, 0) || 1;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-sm font-semibold tracking-tight text-foreground">{title}</h2>
            <p className="text-sm font-semibold tabular-nums text-foreground">
              {currency}{total.toLocaleString()}
            </p>
          </div>
          <div
            role="img"
            aria-label={categories.map((c) => `${c.label} ${currency}${c.amount.toLocaleString()}`).join(", ")}
            className="mt-3 flex h-3 overflow-hidden rounded-full bg-muted"
          >
            {categories.map((c, i) => (
              <div
                key={c.label}
                aria-hidden
                style={{
                  width: `${(c.amount / sum) * 100}%`,
                  backgroundColor: `color-mix(in srgb, var(--color-primary) ${SHADES[Math.min(i, SHADES.length - 1)]}%, transparent)`,
                }}
              />
            ))}
          </div>
          <ul className="mt-3 space-y-1.5">
            {categories.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2 text-sm">
                <span
                  aria-hidden
                  className="size-3 shrink-0 rounded-sm"
                  style={{ backgroundColor: `color-mix(in srgb, var(--color-primary) ${SHADES[Math.min(i, SHADES.length - 1)]}%, transparent)` }}
                />
                <span className="min-w-0 flex-1 truncate text-muted-foreground">{c.label}</span>
                <span className="shrink-0 tabular-nums text-foreground">{currency}{c.amount.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
);
TripBudgetBar.displayName = "TripBudgetBar";

export { TripBudgetBar };
