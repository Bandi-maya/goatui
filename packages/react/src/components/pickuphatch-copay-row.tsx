"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickuphatchCopayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lines on the order. */
  lines: PickuphatchLine[];
  /** Amount covered by the plan. */
  covered: number;
  /** Currency symbol. */
  currency?: string;
}

export interface PickuphatchLine {
  id: string;
  /** Item as written. */
  label: string;
  /** Price for one. */
  price: number;
  /** How many. */
  qty: number;
}
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** An order cost row. One line per item, a bar split into the covered part and the part to pay, and a line in words (2 lines, total $45.00, covered $30.00, to pay $15.00). The total is each price times its count and the part to pay is the total less the covered amount, never below zero. Prices are props from the hatch, nothing is charged. */
const PickuphatchCopayRow = React.forwardRef<HTMLDivElement, PickuphatchCopayRowProps>(({ lines, covered, currency = "$", className, ...props }, ref) => {
  const total = lines.reduce((a, l) => a + l.qty * l.price, 0);
  const cov = Math.min(covered, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{lines.map((l) => (<li key={l.id} className="flex items-center justify-between gap-2 text-xs font-semibold text-foreground"><span>{`${l.qty} x ${l.label}`}</span><span>{money(l.qty * l.price, currency)}</span></li>))}</ul>
      <div aria-hidden className="mt-2 flex h-3 w-full overflow-hidden rounded-md border-2 border-foreground"><span className="h-full bg-foreground" style={{ width: `${total > 0 ? (cov / total) * 100 : 0}%` }} /><span className="h-full flex-1 bg-card" /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${plural(lines.length, "line")}, total ${money(total, currency)}, covered ${money(cov, currency)}, to pay ${money(total - cov, currency)}`}</p>
    </div>
  );
});
PickuphatchCopayRow.displayName = "PickuphatchCopayRow";

export { PickuphatchCopayRow };
