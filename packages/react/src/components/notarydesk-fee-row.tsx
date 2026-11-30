"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NotarydeskFeeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fee for one act. */
  fee: number;
  /** Acts on the visit. */
  acts: number;
  /** Extras on the visit. */
  extras?: NotarydeskLine[];
  /** Currency symbol. */
  currency?: string;
}

export interface NotarydeskLine {
  id: string;
  /** Extra as written. */
  label: string;
  /** Price for one. */
  price: number;
  /** How many. */
  qty: number;
}
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A visit fee row. A ledger with the acts at the fee, one line per extra and a ruled total, and a line in words (2 acts at $10.00, extras $4.00, total $24.00). Extras are each price times its count. Prices are props from the desk, nothing is charged. */
const NotarydeskFeeRow = React.forwardRef<HTMLDivElement, NotarydeskFeeRowProps>(({ fee, acts, extras = [], currency = "$", className, ...props }, ref) => {
  const ex = extras.reduce((a, l) => a + l.qty * l.price, 0);
  const rows: [string, number][] = [[`${plural(acts, "act")} at ${money(fee, currency)}`, fee * acts], ...extras.map((l): [string, number] => [`${l.qty} x ${l.label}`, l.qty * l.price])];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{rows.map(([t, v], i) => (<li key={i} className="flex items-center justify-between gap-2 text-xs font-semibold text-foreground"><span>{t}</span><span>{money(v, currency)}</span></li>))}</ul>
      <div aria-hidden className="mt-1 flex items-center justify-between border-t-2 border-foreground pt-1 text-xs font-bold text-foreground"><span>Total</span><span>{money(fee * acts + ex, currency)}</span></div>
      <p role="status" className="sr-only">{`${plural(acts, "act")} at ${money(fee, currency)}, extras ${money(ex, currency)}, total ${money(fee * acts + ex, currency)}`}</p>
    </div>
  );
});
NotarydeskFeeRow.displayName = "NotarydeskFeeRow";

export { NotarydeskFeeRow };
