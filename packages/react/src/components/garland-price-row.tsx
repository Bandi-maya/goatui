"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarlandPriceLine {
  id: string;
  /** Line as written, for example Centrepieces. */
  label: string;
  /** Quantity. */
  qty: number;
  /** Price of one. */
  price: number;
}

export interface GarlandPriceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lines of the florist's quote. */
  lines: GarlandPriceLine[];
  /** Percent of the total due as a deposit, as the florist states it. */
  depositPct: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A florist quote row. Each line with its quantity and line total, and the total with the deposit in words (Total $960.00, deposit 30%, $288.00 due now). Prices and the deposit are props from the quote, nothing is charged. */
const GarlandPriceRow = React.forwardRef<HTMLDivElement, GarlandPriceRowProps>(({ lines, depositPct, currency = "$", className, ...props }, ref) => {
  const total = lines.reduce((a, l) => a + l.qty * l.price, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-0.5">{lines.map((l) => <li key={l.id} className="flex justify-between gap-2 text-xs text-foreground"><span>{l.qty} x {l.label}</span><span className="font-semibold">{money(l.qty * l.price, currency)}</span></li>)}</ul>
      <p role="status" className="mt-2 border-t-2 border-border pt-2 text-xs font-semibold text-foreground">{`Total ${money(total, currency)}, deposit ${depositPct}%, ${money((total * depositPct) / 100, currency)} due now`}</p>
    </div>
  );
});
GarlandPriceRow.displayName = "GarlandPriceRow";

export { GarlandPriceRow };
