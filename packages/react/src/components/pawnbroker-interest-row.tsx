"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawnbrokerInterestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Amount lent. */
  principal: number;
  /** Interest accrued so far. */
  interest: number;
  /** Days the loan has run. */
  days: number;
  /** Currency symbol shown before each amount. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A loan interest row. One bar split into a solid part for the amount lent and an outlined part for the interest accrued, and a line in words (Interest $200.00 lent, $12.00 accrued over 30 days, $212.00 in all). Amounts and days are props from the desk, nothing is advised. */
const PawnbrokerInterestRow = React.forwardRef<HTMLDivElement, PawnbrokerInterestRowProps>(({ principal, interest, days, currency = "$", className, ...props }, ref) => {
  const total = principal + interest;
  const w = (n: number) => `${total === 0 ? 0 : (n / total) * 100}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-5 overflow-hidden rounded-md border-2 border-foreground">
        <span className="bg-foreground" style={{ width: w(principal) }} />
        <span className="flex-1 border-l-2 border-foreground" />
      </div>
      <div aria-hidden className="mt-1.5 flex gap-4 text-xs font-bold text-foreground">
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-md border-2 border-foreground bg-foreground" />lent</span>
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-md border-2 border-foreground bg-card" />interest</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Interest ${money(principal, currency)} lent, ${money(interest, currency)} accrued over ${days} ${days === 1 ? "day" : "days"}, ${money(total, currency)} in all`}</p>
    </div>
  );
});
PawnbrokerInterestRow.displayName = "PawnbrokerInterestRow";

export { PawnbrokerInterestRow };
