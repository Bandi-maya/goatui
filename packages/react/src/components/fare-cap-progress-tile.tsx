"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface FareCapProgressTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  spent?: number;
  cap?: number;
  period?: string;
  currency?: string;
}

/** Fare cap progress tile: how much has been spent toward the daily or weekly cap, after which rides are free. */
export const FareCapProgressTile = React.forwardRef<HTMLDivElement, FareCapProgressTileProps>(function FareCapProgressTile(
  { className, spent = 3.4, cap = 5, period = "today", currency = "$", ...props }, ref
) {
  const capped = spent >= cap;
  const pct = cap > 0 ? Math.min(100, Math.round((spent / cap) * 100)) : 0;
  const money = (n: number) => `${currency}${n.toFixed(2)}`;
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">Fare cap {period}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{money(Math.min(spent, cap))} <span className="text-sm font-normal text-muted-foreground">of {money(cap)}</span></p>
      <div role="img" aria-label={`${pct} percent of the cap`} className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full transition-all duration-200 ease-out motion-reduce:transition-none", capped ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} />
      </div>
      <p className={cn("mt-2 text-xs", capped ? "font-medium text-success" : "text-muted-foreground")}>{capped ? "Cap reached. Rides are free for the rest of the period." : `${money(cap - spent)} more until rides are free`}</p>
    </div>
  );
});
