"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalaryRangeTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Market low. */
  low: number;
  /** Market high. */
  high: number;
  /** Your target. */
  target: number;
  /** The offer, once you have one. */
  offer?: number;
  currency?: string;
}

const k = (n: number) => `${Math.round(n / 1000)}k`;

/** A salary range tile for negotiation. A market range bar with a Target marker and an Offer marker, the three amounts in text, and a line that says where the offer sits against the target in words (below, at, or above, with a percent). */
const SalaryRangeTile = React.forwardRef<HTMLDivElement, SalaryRangeTileProps>(({ low, high, target, offer, currency = "$", className, ...props }, ref) => {
  const pos = (n: number) => `${Math.max(0, Math.min(100, ((n - low) / Math.max(1, high - low)) * 100))}%`;
  const gap = offer === undefined ? null : Math.round(((offer - target) / target) * 100);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Salary range</p>
      <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">{currency}{k(low)} to {currency}{k(high)}<span className="ml-1 text-xs font-normal text-muted-foreground">market</span></p>
      <div className="relative mt-8 mb-14 h-3 rounded-sm border-2 border-foreground" role="img" aria-label={`Market ${k(low)} to ${k(high)}, target ${k(target)}${offer !== undefined ? `, offer ${k(offer)}` : ""}`}>
        <span className="absolute -top-7 -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-foreground" style={{ left: pos(target) }}>Target {k(target)}</span><span className="absolute -top-4 h-6 w-0.5 -translate-x-1/2 bg-foreground" style={{ left: pos(target) }} />
        {offer !== undefined && <><span className="absolute top-3 h-6 w-3 -translate-x-1/2 rounded-sm border-2 border-foreground bg-foreground" style={{ left: pos(offer) }} /><span className="absolute top-9 -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-foreground" style={{ left: pos(offer) }}>Offer {k(offer)}</span></>}
      </div>
      {gap !== null && <p className="text-sm font-semibold text-foreground" aria-live="polite">{gap === 0 ? "The offer is at your target." : gap < 0 ? `The offer is ${Math.abs(gap)}% below your target.` : `The offer is ${gap}% above your target.`}</p>}
    </div>
  );
});
SalaryRangeTile.displayName = "SalaryRangeTile";

export { SalaryRangeTile };
