"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DoorcallBillRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Part lines on the ticket. */
  lines: DoorcallLine[];
  /** Callout fee for the ticket. */
  callout: number;
  /** Currency symbol. */
  currency?: string;
}

export interface DoorcallLine {
  id: string;
  /** Part as written. */
  label: string;
  /** Price for one. */
  price: number;
  /** How many. */
  qty: number;
}
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A callout bill row. A ticket with the callout fee on the first line then one line per part, and a line in words (Callout $45.00, 2 lines, parts $18.00, total $63.00). Parts are each price times its count. Prices are props from the desk, nothing is charged. */
const DoorcallBillRow = React.forwardRef<HTMLDivElement, DoorcallBillRowProps>(({ lines, callout, currency = "$", className, ...props }, ref) => {
  const parts = lines.reduce((a, l) => a + l.qty * l.price, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1 border-l-4 border-foreground pl-2">
        <li className="flex items-center justify-between gap-2 text-xs font-semibold text-foreground"><span>Callout</span><span>{money(callout, currency)}</span></li>
        {lines.map((l) => (<li key={l.id} className="flex items-center justify-between gap-2 text-xs font-semibold text-foreground"><span>{`${l.qty} x ${l.label}`}</span><span>{money(l.qty * l.price, currency)}</span></li>))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Callout ${money(callout, currency)}, ${plural(lines.length, "line")}, parts ${money(parts, currency)}, total ${money(callout + parts, currency)}`}</p>
    </div>
  );
});
DoorcallBillRow.displayName = "DoorcallBillRow";

export { DoorcallBillRow };
