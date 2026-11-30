"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BuyerPremiumBreakdownProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Winning or planned bid, called the hammer price. */
  hammer: number;
  /** Buyer premium as a percent of hammer. */
  premiumPercent: number;
  /** Tax as a percent applied to hammer plus premium. */
  taxPercent?: number;
  /** Flat fee, for example online bidding. */
  flatFee?: number;
  flatFeeLabel?: string;
  currency?: string;
}

/** What a bid really costs. Hammer price, buyer premium with its percent, optional flat fee, tax on the sum, and a total in large type. Amounts are rounded to whole cents and the sentence under the total states the uplift over the hammer price. */
const BuyerPremiumBreakdown = React.forwardRef<HTMLDivElement, BuyerPremiumBreakdownProps>(({ hammer, premiumPercent, taxPercent = 0, flatFee = 0, flatFeeLabel = "Online bidding fee", currency = "$", className, ...props }, ref) => {
  const premium = Math.round(hammer * premiumPercent) / 100, base = hammer + premium + flatFee, tax = Math.round(base * taxPercent) / 100, total = base + tax;
  const f = (n: number) => `${currency}${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const rows: [string, string][] = [["Hammer price", f(hammer)], [`Buyer premium, ${premiumPercent}%`, f(premium)]];
  if (flatFee) rows.push([flatFeeLabel, f(flatFee)]);
  if (taxPercent) rows.push([`Tax, ${taxPercent}%`, f(tax)]);
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
      <dl className="flex flex-col gap-1 text-sm">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-2"><dt className="text-muted-foreground">{k}</dt><dd className="tabular-nums text-foreground">{v}</dd></div>)}</dl>
      <div className="mt-2 flex items-baseline justify-between border-t-2 border-foreground pt-2"><p className="text-sm font-semibold text-foreground">You pay</p><p className="text-2xl font-semibold tabular-nums text-foreground">{f(total)}</p></div>
      <p className="mt-1 text-xs text-muted-foreground">That is {f(total - hammer)} more than the hammer price.</p>
    </div>
  );
});
BuyerPremiumBreakdown.displayName = "BuyerPremiumBreakdown";

export { BuyerPremiumBreakdown };
