"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RinkhireFeeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rate for one pair. */
  rate: number;
  /** Pairs hired. */
  pairs: number;
  /** Extras on the hire. */
  extras?: RinkhireLine[];
  /** Currency symbol. */
  currency?: string;
}

export interface RinkhireLine {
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

/** A skate hire fee row. A small table with columns for item, count and amount, the pairs first then each extra, and a ruled total, with a line in words (3 pairs at $4.00, extras $3.00, total $15.00). Extras are each price times its count. Prices are props from the counter, nothing is charged. */
const RinkhireFeeRow = React.forwardRef<HTMLDivElement, RinkhireFeeRowProps>(({ rate, pairs, extras = [], currency = "$", className, ...props }, ref) => {
  const ex = extras.reduce((a, l) => a + l.qty * l.price, 0);
  const rows: [string, number, number][] = [["Skates", pairs, rate * pairs], ...extras.map((l): [string, number, number] => [l.label, l.qty, l.qty * l.price])];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <table aria-hidden className="w-full text-xs font-semibold text-foreground"><thead><tr className="border-b-2 border-foreground text-left"><th className="py-0.5 font-bold">Item</th><th className="py-0.5 text-center font-bold">Qty</th><th className="py-0.5 text-right font-bold">Amount</th></tr></thead><tbody>{rows.map(([t, q, v], i) => (<tr key={i}><td className="py-0.5">{t}</td><td className="py-0.5 text-center">{q}</td><td className="py-0.5 text-right">{money(v, currency)}</td></tr>))}</tbody><tfoot><tr className="border-t-2 border-foreground font-bold"><td className="py-0.5" colSpan={2}>Total</td><td className="py-0.5 text-right">{money(rate * pairs + ex, currency)}</td></tr></tfoot></table>
      <p role="status" className="sr-only">{`${plural(pairs, "pair")} at ${money(rate, currency)}, extras ${money(ex, currency)}, total ${money(rate * pairs + ex, currency)}`}</p>
    </div>
  );
});
RinkhireFeeRow.displayName = "RinkhireFeeRow";

export { RinkhireFeeRow };
