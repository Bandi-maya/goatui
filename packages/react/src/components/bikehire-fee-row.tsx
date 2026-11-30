"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BikehireFeeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hire fee for the block. */
  hireFee: number;
  /** Extras on the hire. */
  extras: BikehireLine[];
  /** Deposit held for the hire. */
  deposit: number;
  /** Currency symbol. */
  currency?: string;
}

export interface BikehireLine {
  id: string;
  /** Extra as written. */
  label: string;
  /** Price for one. */
  price: number;
  /** How many. */
  qty: number;
}
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A hire fee row. The hire fee and one line per extra, then the deposit held on its own line, and a line in words (Hire $12.00, extras $5.00, total $17.00, deposit $50.00 held). Extras are each price times its count. Prices are props from the kiosk, nothing is charged. */
const BikehireFeeRow = React.forwardRef<HTMLDivElement, BikehireFeeRowProps>(({ hireFee, extras, deposit, currency = "$", className, ...props }, ref) => {
  const ex = extras.reduce((a, l) => a + l.qty * l.price, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        <li className="flex items-center justify-between gap-2 text-xs font-semibold text-foreground"><span>Hire</span><span>{money(hireFee, currency)}</span></li>
        {extras.map((l) => (<li key={l.id} className="flex items-center justify-between gap-2 text-xs font-semibold text-foreground"><span>{`${l.qty} x ${l.label}`}</span><span>{money(l.qty * l.price, currency)}</span></li>))}
        <li className="flex items-center justify-between gap-2 rounded-md border-2 border-dashed border-border px-2 py-1 text-xs font-semibold text-foreground"><span>Deposit held</span><span>{money(deposit, currency)}</span></li>
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Hire ${money(hireFee, currency)}, extras ${money(ex, currency)}, total ${money(hireFee + ex, currency)}, deposit ${money(deposit, currency)} held`}</p>
    </div>
  );
});
BikehireFeeRow.displayName = "BikehireFeeRow";

export { BikehireFeeRow };
