"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface CashflowMonth {
  id: string;
  label: string;
  inflow: number;
  outflow: number;
}

export interface CashflowBarsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  months?: CashflowMonth[];
  currency?: string;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_MONTHS: CashflowMonth[] = [
  { id: "jun", label: "Jun", inflow: 3200, outflow: 2100 },
  { id: "jul", label: "Jul", inflow: 3200, outflow: 2600 },
  { id: "aug", label: "Aug", inflow: 3400, outflow: 2300 },
  { id: "sep", label: "Sep", inflow: 3200, outflow: 2900 },
  { id: "oct", label: "Oct", inflow: 3550, outflow: 2400 },
  { id: "nov", label: "Nov", inflow: 3200, outflow: 1800 },
];

/** Paired in/out bars per month with a selectable net line. */
const CashflowBars = React.forwardRef<HTMLDivElement, CashflowBarsProps>(
  ({ months = DEFAULT_MONTHS, currency = "$", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [active, setActive] = React.useState(months[months.length - 1]?.id ?? "");
    const max = Math.max(...months.map((m) => Math.max(m.inflow, m.outflow)));
    const current = months.find((m) => m.id === active) ?? months[months.length - 1];
    const net = current ? current.inflow - current.outflow : 0;

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold">Cashflow</h3>
          {current ? (
            <p className="text-xs text-muted-foreground">
              {current.label} net{" "}
              <b className={cn("tabular-nums", net >= 0 ? "text-success" : "text-destructive")}>
                {net >= 0 ? "+" : "−"}
                {currency}
                {Math.abs(net).toLocaleString()}
              </b>
            </p>
          ) : null}
        </div>
        <div className="mt-4 flex h-32 items-end gap-3" role="list">
          {months.map((m, i) => (
            <button
              key={m.id}
              type="button"
              role="listitem"
              aria-pressed={active === m.id}
              aria-label={`${m.label}: in ${m.inflow}, out ${m.outflow}`}
              onClick={() => setActive(m.id)}
              className="flex min-w-0 flex-1 flex-col items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex h-24 w-full items-end justify-center gap-1">
                <motion.span
                  initial={{ height: 0 }}
                  animate={{ height: `${(m.inflow / max) * 100}%` }}
                  transition={reduce ? { duration: 0 } : { ...SPRING, delay: i * 0.04 }}
                  className={cn("w-3 rounded-t-sm", active === m.id ? "bg-success" : "bg-success/50")}
                />
                <motion.span
                  initial={{ height: 0 }}
                  animate={{ height: `${(m.outflow / max) * 100}%` }}
                  transition={reduce ? { duration: 0 } : { ...SPRING, delay: i * 0.04 + 0.03 }}
                  className={cn("w-3 rounded-t-sm", active === m.id ? "bg-destructive" : "bg-destructive/40")}
                />
              </span>
              <span className={cn("text-[10px] font-semibold", active === m.id ? "text-foreground" : "text-muted-foreground")}>{m.label}</span>
            </button>
          ))}
        </div>
        <div className="mt-2 flex justify-center gap-4 text-[11px] font-medium text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-success" /> Money in
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-destructive" /> Money out
          </span>
        </div>
      </div>
    );
  }
);
CashflowBars.displayName = "CashflowBars";

export { CashflowBars };
