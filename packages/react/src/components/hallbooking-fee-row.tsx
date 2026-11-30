"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HallbookingFeeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hire rate for one hour. */
  rate: number;
  /** Hours booked. */
  hours: number;
  /** Extras on the booking. */
  extras?: HallbookingLine[];
  /** Currency symbol. */
  currency?: string;
}

export interface HallbookingLine {
  id: string;
  /** Extra as written. */
  label: string;
  /** Price for one. */
  price: number;
  /** How many. */
  qty: number;
}
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A hall hire fee row. A receipt with the hours at the rate, one line per extra, each joined to its amount by a dotted leader, and a ruled total, with a line in words (Hire 4 h at $20.00, extras $15.00, total $95.00). Extras are each price times its count. Prices are props from the desk, nothing is charged. */
const HallbookingFeeRow = React.forwardRef<HTMLDivElement, HallbookingFeeRowProps>(({ rate, hours, extras = [], currency = "$", className, ...props }, ref) => {
  const ex = extras.reduce((a, l) => a + l.qty * l.price, 0);
  const rows: [string, number][] = [[`Hire ${hours} h at ${money(rate, currency)}`, rate * hours], ...extras.map((l): [string, number] => [`${l.qty} x ${l.label}`, l.qty * l.price])];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{rows.map(([t, v], i) => (<li key={i} className="flex items-end gap-1 text-xs font-semibold text-foreground"><span>{t}</span><span className="mb-1 h-0 flex-1 border-b-2 border-dotted border-foreground" /><span>{money(v, currency)}</span></li>))}</ul>
      <div aria-hidden className="mt-1 flex items-center justify-between border-t-2 border-foreground pt-1 text-sm font-bold text-foreground"><span>Total</span><span>{money(rate * hours + ex, currency)}</span></div>
      <p role="status" className="sr-only">{`Hire ${hours} h at ${money(rate, currency)}, extras ${money(ex, currency)}, total ${money(rate * hours + ex, currency)}`}</p>
    </div>
  );
});
HallbookingFeeRow.displayName = "HallbookingFeeRow";

export { HallbookingFeeRow };
