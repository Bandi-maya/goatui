"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LensbenchQuoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lines of the repair quote. */
  lines: LensbenchLine[];
  /** Currency symbol. */
  currency?: string;
}

export interface LensbenchLine {
  id: string;
  /** Work or part as written, for example Nose pads. */
  label: string;
  /** Quantity. */
  qty: number;
  /** Price for one. Zero means no charge. */
  price: number;
}
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A repair quote row. Each line with its quantity and price (or No charge in words) and a line total, and a line that counts the items and totals the quote (3 items, total $18.50). Lines and prices are props from the stall, nothing is charged. */
const LensbenchQuoteRow = React.forwardRef<HTMLDivElement, LensbenchQuoteRowProps>(({ lines, currency = "$", className, ...props }, ref) => {
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const items = lines.reduce((s, l) => s + l.qty, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {lines.map((l) => (
          <li key={l.id} className="flex items-baseline justify-between gap-3">
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{l.label}</span><span className="block text-xs text-muted-foreground">{l.price === 0 ? `${l.qty} x No charge` : `${l.qty} x ${money(l.price, currency)}`}</span></span>
            <span className="text-sm font-semibold text-foreground">{l.price === 0 ? "No charge" : money(l.qty * l.price, currency)}</span>
          </li>))}
      </ul>
      <p role="status" className="mt-2 border-t-2 border-border pt-2 text-xs font-semibold text-foreground">{`${plural(items, "item")}, total ${money(total, currency)}`}</p>
    </div>
  );
});
LensbenchQuoteRow.displayName = "LensbenchQuoteRow";

export { LensbenchQuoteRow };
