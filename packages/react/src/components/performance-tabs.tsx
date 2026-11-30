"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PerformancePeriod {
  id: string;
  label: string;
  /** Absolute change for the period, e.g. "+$1,240". */
  change: string;
  /** Signed percent, drives colour. */
  changePct: number;
}

export interface PerformanceTabsProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  title?: string;
  periods: PerformancePeriod[];
  selected?: string;
  defaultSelected?: string;
  onSelectedChange?: (id: string) => void;
}

/** Performance period tabs: pill radiogroup with the selected period's change below. */
const PerformanceTabs = React.forwardRef<HTMLElement, PerformanceTabsProps>(
  ({ className, "aria-label": ariaLabel, title, periods, selected, defaultSelected, onSelectedChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultSelected ?? periods[0]?.id);
    const current = selected ?? inner;
    const idx = Math.max(0, periods.findIndex((p) => p.id === current));
    const active = periods[idx];
    const pick = (id: string) => {
      if (selected === undefined) setInner(id);
      onSelectedChange?.(id);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
          {title && <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h2>}
          <div
            role="radiogroup"
            aria-label={ariaLabel}
            className={cn("flex flex-wrap gap-1", title && "mt-3")}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                pick(periods[Math.min(periods.length - 1, idx + 1)].id);
              }
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                pick(periods[Math.max(0, idx - 1)].id);
              }
            }}
          >
            {periods.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={p.id === current}
                tabIndex={p.id === current ? 0 : -1}
                onClick={() => pick(p.id)}
                className={cn(
                  "min-h-11 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  p.id === current ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
          {active && (
            <div aria-live="polite" className="mt-4">
              <p className={cn("text-2xl font-semibold tabular-nums tracking-tight sm:text-3xl", active.changePct >= 0 ? "text-success" : "text-destructive")}>
                {active.change}
              </p>
              <p className={cn("text-sm tabular-nums", active.changePct >= 0 ? "text-success" : "text-destructive")}>
                {active.changePct >= 0 ? "+" : ""}{active.changePct.toFixed(2)}% <span className="text-muted-foreground">({active.label})</span>
              </p>
            </div>
          )}
        </div>
      </section>
    );
  }
);
PerformanceTabs.displayName = "PerformanceTabs";

export { PerformanceTabs };
