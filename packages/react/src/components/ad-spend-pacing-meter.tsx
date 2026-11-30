"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface AdSpendPacingMeterProps extends Omit<LoaderBaseProps, "children"> {
  spent: number;
  budget: number;
  /** Fraction of the flight elapsed, 0 to 1. */
  elapsed: number;
  currency?: string;
}

/** Spend bar with an expected-pace tick. Over pace by more than 10 points is flagged, under by more than 10 is flagged as underspending. */
export const AdSpendPacingMeter = React.forwardRef<HTMLDivElement, AdSpendPacingMeterProps>(({ spent, budget, elapsed, currency = "USD", className, label = "Ad spend pacing", ...props }, ref) => {
  const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
  const used = budget > 0 ? Math.max(0, spent / budget) : 0;
  const e = Math.max(0, Math.min(1, elapsed));
  const gap = (used - e) * 100;
  const state = gap > 10 ? "Overpacing" : gap < -10 ? "Underspending" : "On pace";
  const tone = state === "Overpacing" ? "bg-destructive" : state === "Underspending" ? "bg-warning" : "bg-success";
  return (
    <div ref={ref} role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={budget} aria-valuenow={spent} aria-valuetext={`${money(spent)} of ${money(budget)}, ${state}`} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
      <div className="flex items-baseline justify-between text-xs"><span className="font-semibold text-foreground">{money(spent)} <span className="font-normal text-muted-foreground">of {money(budget)}</span></span><span className={cn("font-semibold", state === "On pace" ? "text-success" : state === "Overpacing" ? "text-destructive" : "text-foreground")}>{state}</span></div>
      <div className="relative h-2.5 rounded-full bg-muted" aria-hidden="true">
        <motion.span className={cn("absolute inset-y-0 left-0 w-full origin-left rounded-full", tone)} initial={{ scaleX: 0 }} animate={{ scaleX: Math.min(1, used) }} transition={springSoft} />
        <span className="absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full bg-foreground" style={{ left: `${e * 100}%` }} />
      </div>
      <p className="m-0 text-[11px] text-muted-foreground">Expected {money(budget * e)} by now</p>
    </div>
  );
});
AdSpendPacingMeter.displayName = "AdSpendPacingMeter";
