"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketPart { id: string; label: string; cost: number }

export interface BasketEstimateTileProps extends React.HTMLAttributes<HTMLDivElement> {
  parts: readonly BasketPart[];
  budget?: number;
  currency?: string;
  /** Items with no price yet. */
  unpriced?: number;
}

/** The estimated cost of the week's shopping. The total, a budget sentence, a split bar with a letter per part, a list of the parts with their cost and share, and a note on items that have no price yet. */
const BasketEstimateTile = React.forwardRef<HTMLDivElement, BasketEstimateTileProps>(({ parts, budget, currency = "$", unpriced = 0, className, ...props }, ref) => {
  const total = parts.reduce((a, p) => a + p.cost, 0), diff = budget !== undefined ? budget - total : undefined;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Estimated shop</p>
      <p className="text-3xl font-semibold tabular-nums text-foreground">{currency}{total.toFixed(2)}</p>
      {diff !== undefined && <p className="text-sm font-semibold text-foreground">{diff >= 0 ? `${currency}${diff.toFixed(2)} under budget` : `${currency}${(-diff).toFixed(2)} over budget`}<span className="font-normal text-muted-foreground"> of {currency}{budget}</span></p>}
      <div role="img" aria-label="Cost split" className="mt-2 flex h-5 gap-0.5">{parts.map((p, i) => <span key={p.id} className={cn("flex items-center justify-center rounded-sm border-2 border-foreground text-[10px] font-semibold", i % 2 === 0 ? "bg-foreground text-background" : "bg-transparent text-foreground")} style={{ width: `${(p.cost / (total || 1)) * 100}%` }}>{String.fromCharCode(65 + i)}</span>)}</div>
      <ul className="mt-2 flex flex-col gap-0.5 text-sm">{parts.map((p, i) => <li key={p.id} className="flex items-baseline justify-between gap-2"><span className="text-foreground"><span className="mr-1.5 font-semibold">{String.fromCharCode(65 + i)}</span>{p.label}</span><span className="tabular-nums text-muted-foreground">{currency}{p.cost.toFixed(2)}, {total ? Math.round((p.cost / total) * 100) : 0}%</span></li>)}</ul>
      {unpriced > 0 && <p className="mt-2 text-xs text-muted-foreground">{`${unpriced} item${unpriced === 1 ? " has" : "s have"} no price yet, so the total may rise.`}</p>}
    </div>
  );
});
BasketEstimateTile.displayName = "BasketEstimateTile";

export { BasketEstimateTile };
