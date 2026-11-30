"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RinkhireDepositRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Deposits held at the counter. */
  held: number;
  /** Amount held for each. */
  each: number;
  /** Deposits handed back. */
  returned: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A deposits held row. A stack of coin shaped cells, one for each deposit, solid while held and dashed once handed back, and a line in words (Deposits 5 taken, 2 handed back, 3 held, $30.00 held). The sum is the deposits held times the amount each. Counts and amounts are props from the counter, nothing is charged. */
const RinkhireDepositRow = React.forwardRef<HTMLDivElement, RinkhireDepositRowProps>(({ held, each, returned, currency = "$", className, ...props }, ref) => {
  const back = Math.min(returned, held);
  const now = held - back;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: Math.min(held, 16) }, (_, i) => (<span key={i} className={cn("h-5 w-5 rounded-md border-2 border-foreground", i < now ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Deposits ${held} taken, ${back} handed back, ${now} held, ${money(now * each, currency)} held`}</p>
    </div>
  );
});
RinkhireDepositRow.displayName = "RinkhireDepositRow";

export { RinkhireDepositRow };
