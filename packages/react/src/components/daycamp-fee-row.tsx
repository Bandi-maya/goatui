"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DaycampFeeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days booked. */
  days: number;
  /** Rate for one day. */
  rate: number;
  /** Add-on charges, each a price. */
  addOns?: number[];
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A stay fee row. A line of day blocks, then a line in words (3 days at $32.00, 1 add-on $8.00, total $104.00). The total is the days times the rate plus the add-ons. Prices are props from the desk, nothing is charged. */
const DaycampFeeRow = React.forwardRef<HTMLDivElement, DaycampFeeRowProps>(({ days, rate, addOns = [], currency = "$", className, ...props }, ref) => {
  const extra = addOns.reduce((a, b) => a + b, 0);
  const total = days * rate + extra;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: days }, (_, i) => (<span key={i} className="h-5 flex-1 rounded-md border-2 border-foreground bg-foreground" />))}{addOns.map((_, i) => (<span key={`a${i}`} className="h-5 w-5 shrink-0 rounded-md border-2 border-dashed border-foreground bg-card" />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${plural(days, "day")} at ${money(rate, currency)}${addOns.length ? `, ${plural(addOns.length, "add-on")} ${money(extra, currency)}` : ""}, total ${money(total, currency)}`}</p>
    </div>
  );
});
DaycampFeeRow.displayName = "DaycampFeeRow";

export { DaycampFeeRow };
