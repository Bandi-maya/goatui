"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface HealthSignal {
  name: string;
  /** 0 to 100. */
  value: number;
}
export interface AccountHealthMeterProps extends Omit<LoaderBaseProps, "children"> {
  /** Overall score 0 to 100. */
  score: number;
  signals?: HealthSignal[];
  /** Change since last period. */
  trend?: number;
}

/** Overall account health ring with signal bars underneath. Bands: under 40 at risk, 40 to 69 watch, 70 and up healthy. */
export const AccountHealthMeter = React.forwardRef<HTMLDivElement, AccountHealthMeterProps>(({ score, signals = [], trend, className, label = "Account health", ...props }, ref) => {
  const s = Math.max(0, Math.min(100, score));
  const band = s >= 70 ? "Healthy" : s >= 40 ? "Watch" : "At risk";
  const stroke = s >= 70 ? "stroke-success" : s >= 40 ? "stroke-warning" : "stroke-destructive";
  const bar = (v: number) => (v >= 70 ? "bg-success" : v >= 40 ? "bg-warning" : "bg-destructive");
  const C = 2 * Math.PI * 34;
  return (
    <div ref={ref} role="group" aria-label={`${label}: ${Math.round(s)}, ${band}`} className={cn("box-border grid w-full max-w-xs gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center gap-4">
        <svg viewBox="0 0 80 80" className="h-20 w-20 shrink-0 -rotate-90" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="none" strokeWidth="8" className="stroke-muted" />
          <motion.circle cx="40" cy="40" r="34" fill="none" strokeWidth="8" strokeLinecap="round" strokeDasharray={C} className={stroke} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - s / 100) }} transition={springSoft} />
        </svg>
        <div className="grid gap-0.5">
          <span className="text-2xl font-semibold tabular-nums text-foreground">{Math.round(s)}</span>
          <span className="text-xs font-semibold text-muted-foreground">{band}</span>
          {trend !== undefined && <span className={cn("text-xs tabular-nums", trend >= 0 ? "text-success" : "text-destructive")}>{trend >= 0 ? "+" : ""}{trend} this month</span>}
        </div>
      </div>
      {signals.length > 0 && (
        <ul className="m-0 grid list-none gap-2 p-0">
          {signals.map((g) => (
            <li key={g.name} className="grid gap-1">
              <span className="flex justify-between text-xs"><span className="text-muted-foreground">{g.name}</span><span className="tabular-nums text-foreground">{Math.round(g.value)}</span></span>
              <span className="relative h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true"><motion.span className={cn("absolute inset-y-0 left-0 w-full origin-left rounded-full", bar(g.value))} initial={{ scaleX: 0 }} animate={{ scaleX: Math.max(0, Math.min(1, g.value / 100)) }} transition={springSoft} /></span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
AccountHealthMeter.displayName = "AccountHealthMeter";
