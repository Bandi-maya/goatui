"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SewfixPartsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Part lines on the ticket. */
  lines: SewfixLine[];
  /** Labour charge for the ticket. */
  labour: number;
  /** Currency symbol. */
  currency?: string;
}

export interface SewfixLine {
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

/** A repair ticket cost row. One line per part with its count and price, then a line in words (2 lines, 3 parts, parts $18.00, labour $25.00, total $43.00). Parts are each price times its count. Prices are props from the bench, nothing is charged. */
const SewfixPartsRow = React.forwardRef<HTMLDivElement, SewfixPartsRowProps>(({ lines, labour, currency = "$", className, ...props }, ref) => {
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const parts = lines.reduce((a, l) => a + l.qty * l.price, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{lines.map((l) => (<li key={l.id} className="flex items-center justify-between gap-2 border-b-2 border-dashed border-border pb-1 text-xs font-semibold text-foreground"><span>{`${l.qty} x ${l.label}`}</span><span>{money(l.qty * l.price, currency)}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${plural(lines.length, "line")}, ${plural(count, "part")}, parts ${money(parts, currency)}, labour ${money(labour, currency)}, total ${money(parts + labour, currency)}`}</p>
    </div>
  );
});
SewfixPartsRow.displayName = "SewfixPartsRow";

export { SewfixPartsRow };
