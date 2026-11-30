"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaddlelaunchFeeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hire rate for one hour. */
  rate: number;
  /** Hours hired. */
  hours: number;
  /** Extras on the hire. */
  extras: PaddlelaunchLine[];
  /** Currency symbol. */
  currency?: string;
}

export interface PaddlelaunchLine {
  id: string;
  /** Extra as written. */
  label: string;
  /** Price for one. */
  price: number;
  /** How many. */
  qty: number;
}
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A launch hire fee row. The hire line with hours at the rate and one line per extra, and a line in words (Hire 2 h at $15.00, extras $4.00, total $34.00). Extras are each price times its count. Prices are props from the desk, nothing is charged. */
const PaddlelaunchFeeRow = React.forwardRef<HTMLDivElement, PaddlelaunchFeeRowProps>(({ rate, hours, extras, currency = "$", className, ...props }, ref) => {
  const ex = extras.reduce((a, l) => a + l.qty * l.price, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        <li className="flex items-center justify-between gap-2 border-b-2 border-border pb-1 text-xs font-semibold text-foreground"><span>{`${hours} h at ${money(rate, currency)}`}</span><span>{money(rate * hours, currency)}</span></li>
        {extras.map((l) => (<li key={l.id} className="flex items-center justify-between gap-2 text-xs font-semibold text-foreground"><span>{`${l.qty} x ${l.label}`}</span><span>{money(l.qty * l.price, currency)}</span></li>))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Hire ${hours} h at ${money(rate, currency)}, extras ${money(ex, currency)}, total ${money(rate * hours + ex, currency)}`}</p>
    </div>
  );
});
PaddlelaunchFeeRow.displayName = "PaddlelaunchFeeRow";

export { PaddlelaunchFeeRow };
