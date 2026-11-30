"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { fmtMoney, sumMoney } from "../lib/ride-utils";

export interface TripReceiptItem {
  label: string;
  amount: number;
  detail?: string;
}

export interface TripReceiptLinesProps extends Omit<React.HTMLAttributes<HTMLTableElement>, "children"> {
  items: readonly TripReceiptItem[];
  currency?: string;
  paidWith?: string;
}

/** Trip receipt as a table of line items with a computed total and the payment method. */
const TripReceiptLines = React.forwardRef<HTMLTableElement, TripReceiptLinesProps>(({ items, currency = "$", paidWith, className, ...props }, ref) => {
  const total = sumMoney(items.map((i) => i.amount));
  return (
    <table ref={ref} className={cn("w-full max-w-[380px] border-collapse rounded-2xl border border-border bg-card text-sm text-card-foreground", className)} {...props}>
      <caption className="p-3 text-left font-semibold">Trip receipt</caption>
      <tbody>
        {items.map((i) => (
          <tr key={i.label}>
            <th scope="row" className="px-3 py-1 text-left font-normal"><span>{i.label}</span>{i.detail ? <span className="block text-xs text-muted-foreground">{i.detail}</span> : null}</th>
            <td className="px-3 py-1 text-right tabular-nums">{fmtMoney(i.amount, currency)}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr className="border-t border-border font-semibold"><th scope="row" className="px-3 py-2 text-left">Total</th><td className="px-3 py-2 text-right tabular-nums">{fmtMoney(total, currency)}</td></tr>
        {paidWith ? <tr><td colSpan={2} className="px-3 pb-3 text-xs text-muted-foreground">Paid with {paidWith}</td></tr> : null}
      </tfoot>
    </table>
  );
});
TripReceiptLines.displayName = "TripReceiptLines";

export { TripReceiptLines };
