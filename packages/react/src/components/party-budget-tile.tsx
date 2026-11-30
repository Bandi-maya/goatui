"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PartyBudgetTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Total budget. */
  budget: number;
  /** Spent so far. */
  spent: number;
  /** Children coming, for the per child figure. */
  guests: number;
  currency?: string;
}

/** A party budget remaining tile. A big remaining amount with the word left (or Over by when spent passes the budget), a bar of spent against the budget, and the spend per child. */
const PartyBudgetTile = React.forwardRef<HTMLDivElement, PartyBudgetTileProps>(({ budget, spent, guests, currency = "$", className, ...props }, ref) => {
  const m = (n: number) => `${currency}${Math.round(Math.abs(n)).toLocaleString("en-US")}`;
  const left = budget - spent;
  const over = left < 0;
  const pct = budget > 0 ? Math.min(100, (spent / budget) * 100) : 100;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", over ? "border-dashed border-foreground" : "border-border", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Party budget</p>
      <p className="mt-1 flex items-baseline gap-2"><span className="text-4xl font-semibold tabular-nums leading-none text-foreground">{m(left)}</span><span className="text-sm font-semibold text-foreground">{over ? "over" : "left"}</span></p>
      <div role="progressbar" aria-label="Budget spent" aria-valuemin={0} aria-valuemax={budget} aria-valuenow={Math.min(spent, budget)} aria-valuetext={`${m(spent)} of ${m(budget)} spent`} className="mt-3 h-3 overflow-hidden rounded-sm border border-border bg-muted"><div className="h-full bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${pct}%` }} /></div>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">{m(spent)} of {m(budget)} spent</p>
      <p className="mt-2 border-t border-border pt-2 text-xs font-semibold tabular-nums text-foreground">{guests > 0 ? `${m(spent / guests)} per child so far` : "No guests yet"}</p>
    </div>
  );
});
PartyBudgetTile.displayName = "PartyBudgetTile";

export { PartyBudgetTile };
