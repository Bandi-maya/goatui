"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrateflipPriceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Price on the sleeve. */
  price: number;
  /** Lowest price in the range the counter lists. */
  low: number;
  /** Highest price in the range the counter lists. */
  high: number;
  /** Currency symbol. */
  currency?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A price range row. A track for the listed range with a mark at the price and a line in words ($24.00, inside the $18.00 to $30.00 range, or $34.00, $4.00 above the $18.00 to $30.00 range). The range is a prop from the counter, nothing is advised. */
const CrateflipPriceRow = React.forwardRef<HTMLDivElement, CrateflipPriceRowProps>(({ price, low, high, currency = "$", className, ...props }, ref) => {
  const out = price < low || price > high;
  const lo = Math.min(price, low) * 0.9;
  const hi = Math.max(price, high) * 1.1;
  const pc = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  const range = `${money(low, currency)} to ${money(high, currency)}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[out ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full"><span className="absolute inset-y-1 rounded-md border-2 border-foreground bg-foreground" style={{ left: pc(low), right: `calc(100% - ${pc(high)})` }} /><span className="absolute top-0 h-4 w-2 rounded-md border-2 border-foreground bg-card" style={{ left: pc(price) }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{out ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{price > high ? `${money(price, currency)}, ${money(price - high, currency)} above the ${range} range` : price < low ? `${money(price, currency)}, ${money(low - price, currency)} below the ${range} range` : `${money(price, currency)}, inside the ${range} range`}</p>
    </div>
  );
});
CrateflipPriceRow.displayName = "CrateflipPriceRow";

export { CrateflipPriceRow };
