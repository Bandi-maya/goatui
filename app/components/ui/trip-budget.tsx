"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface BudgetLine {
  label: string;
  planned: number;
  spent: number;
}

export interface TripBudgetProps extends React.HTMLAttributes<HTMLDivElement> {
  lines?: BudgetLine[];
  title?: string;
  subtitle?: string;
  currency?: string;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_LINES: BudgetLine[] = [
  { label: "Flights", planned: 420, spent: 398 },
  { label: "Stay", planned: 600, spent: 640 },
  { label: "Food", planned: 250, spent: 120 },
  { label: "Local", planned: 90, spent: 35 },
];

const TripBudget = React.forwardRef<HTMLDivElement, TripBudgetProps>(
  ({ className, lines = DEFAULT_LINES, title = "Lisbon", subtitle = "Trip budget", currency = "$", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [view, setView] = React.useState<"spent" | "left">("spent");

    const planned = lines.reduce((a, l) => a + l.planned, 0);
    const spent = lines.reduce((a, l) => a + l.spent, 0);
    const fmt = (n: number) => `${n < 0 ? "-" : ""}${currency}${Math.abs(n).toLocaleString("en-US")}`;

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className={clsx("shrink-0 font-serif text-lg sm:text-xl leading-none tabular-nums", spent > planned ? "text-primary" : "text-foreground")}>
            {view === "spent" ? fmt(spent) : fmt(planned - spent)}
          </span>
        </div>

        <div role="group" aria-label="Show" className="mt-2 flex gap-1">
          {(["spent", "left"] as const).map((v) => (
            <motion.button
              key={v}
              type="button"
              aria-pressed={view === v}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              onClick={() => setView(v)}
              className={clsx(
                "rounded-md px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                view === v ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {v === "spent" ? "Spent" : "Left"}
            </motion.button>
          ))}
        </div>

        <ul className="mt-1 divide-y divide-dashed divide-border">
          {lines.map((l) => {
            const over = l.spent > l.planned;
            const pct = Math.min(100, (l.spent / l.planned) * 100);
            return (
              <li key={l.label} className="py-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="min-w-0 truncate text-sm text-foreground">{l.label}</span>
                  <span className={clsx("shrink-0 text-sm tabular-nums", over && view === "left" ? "text-primary" : "text-foreground")}>
                    {view === "spent" ? fmt(l.spent) : fmt(l.planned - l.spent)}
                  </span>
                </div>
                <span className="mt-1.5 block h-0.5 w-full bg-border">
                  <span
                    className={clsx("block h-full transition-[width] duration-200 ease-out", over ? "bg-primary" : "bg-foreground")}
                    style={{ width: `${pct}%` }}
                  />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
TripBudget.displayName = "TripBudget";

export { TripBudget };
export default TripBudget;
