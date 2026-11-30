"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HallbookingDepositRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Deposit paid so far. */
  paid: number;
  /** Deposit the hall asks for. */
  asked: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A deposit paid row. A bar for the deposit asked with the part paid filled and a tick mark at its end, and a line in words (Deposit $50.00 of $100.00 paid, $50.00 due, or Deposit $100.00 paid). Amounts are props from the desk, nothing is charged. */
const HallbookingDepositRow = React.forwardRef<HTMLDivElement, HallbookingDepositRowProps>(({ paid, asked, currency = "$", className, ...props }, ref) => {
  const p = Math.min(paid, asked);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="h-4 w-full overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="block h-full border-r-2 border-card bg-foreground" style={{ width: `${asked > 0 ? (p / asked) * 100 : 0}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{p >= asked ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{p >= asked ? `Deposit ${money(asked, currency)} paid` : `Deposit ${money(p, currency)} of ${money(asked, currency)} paid, ${money(asked - p, currency)} due`}</p>
    </div>
  );
});
HallbookingDepositRow.displayName = "HallbookingDepositRow";

export { HallbookingDepositRow };
