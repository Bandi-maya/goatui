"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OfferCompareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  company: string;
  role: string;
  /** Yearly base pay. */
  base: number;
  /** Yearly bonus target. */
  bonus: number;
  /** Yearly equity value. */
  equity: number;
  /** Marks the row with the highest total. */
  best?: boolean;
  currency?: string;
}

const k = (n: number) => `${Math.round(n / 1000)}k`;

/** One offer in a comparison. Company and role, base, bonus and equity as k amounts, a stacked bar of the three parts with its own labels, and the total. The best total gets a Highest total tag and a heavy border. */
const OfferCompareRow = React.forwardRef<HTMLDivElement, OfferCompareRowProps>(({ company, role, base, bonus, equity, best, currency = "$", className, ...props }, ref) => {
  const total = base + bonus + equity, pc = (n: number) => `${(n / Math.max(1, total)) * 100}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border bg-card p-3", best ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{company}<span className="ml-2 text-xs font-normal text-muted-foreground">{role}</span></p>{best && <span className="rounded-md bg-foreground px-1.5 text-xs font-semibold text-background">Highest total</span>}</div>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{currency}{k(total)}<span className="ml-1 text-xs font-normal text-muted-foreground">a year</span></p>
      <div role="img" aria-label={`Base ${k(base)}, bonus ${k(bonus)}, equity ${k(equity)}`} className="mt-2 flex h-3 overflow-hidden rounded-sm border-2 border-foreground"><span className="bg-foreground" style={{ width: pc(base) }} /><span className="border-l-2 border-background bg-foreground/60" style={{ width: pc(bonus) }} /><span className="border-l-2 border-background bg-muted" style={{ width: pc(equity) }} /></div>
      <p className="mt-1 flex justify-between text-xs tabular-nums text-muted-foreground"><span>Base {currency}{k(base)}</span><span>Bonus {currency}{k(bonus)}</span><span>Equity {currency}{k(equity)}</span></p>
    </div>
  );
});
OfferCompareRow.displayName = "OfferCompareRow";

export { OfferCompareRow };
