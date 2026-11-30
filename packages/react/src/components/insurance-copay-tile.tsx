"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InsuranceCopayTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Medicine name text. */
  medicine: string;
  /** Full price in whole currency units. */
  price: number;
  /** What the person pays in whole currency units. */
  copay: number;
  /** Deductible still to meet, in whole currency units. Zero means it is met. */
  deductibleLeft?: number;
  /** Currency symbol. */
  currency?: string;
}

/** An insurance copay tile. A big line for what you pay, a split bar of what you pay and what the plan pays, both written out, and a deductible line in words (Deductible met or 40 left on your deductible). */
const InsuranceCopayTile = React.forwardRef<HTMLDivElement, InsuranceCopayTileProps>(({ medicine, price, copay, deductibleLeft = 0, currency = "$", className, ...props }, ref) => {
  const plan = Math.max(0, price - copay);
  const youPct = Math.min(100, Math.round((copay / Math.max(1, price)) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 border-border bg-card p-4", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{medicine}</p>
      <p className="mt-1 text-xs text-muted-foreground">You pay</p>
      <p className="text-4xl font-bold tabular-nums text-foreground">{currency}{copay}</p>
      <div className="mt-3 flex h-2.5 overflow-hidden rounded-md border-2 border-foreground" role="img" aria-label={`You pay ${currency}${copay}, plan pays ${currency}${plan}`}><div className="h-full bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${youPct}%` }} /></div>
      <div className="mt-1 flex justify-between gap-2 text-xs text-foreground"><span><span className="font-semibold">You</span> {currency}{copay}</span><span><span className="font-semibold">Plan</span> {currency}{plan}</span><span className="text-muted-foreground">of {currency}{price}</span></div>
      <p className="mt-2 text-xs font-semibold text-foreground">{deductibleLeft > 0 ? `${currency}${deductibleLeft} left on your deductible` : "Deductible met"}</p>
    </div>
  );
});
InsuranceCopayTile.displayName = "InsuranceCopayTile";

export { InsuranceCopayTile };
