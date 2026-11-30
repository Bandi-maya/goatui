"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProducelineRoundRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Total before rounding. */
  total: number;
  /** Smallest coin step for cash, for example 0.05. */
  step: number;
  /** Currency symbol. */
  currency?: string;
}

const num = (n: number) => Number(n.toFixed(2));
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A cash rounding row. The exact total and the cash total side by side and a line in words (Total $4.37, cash $4.35 at 0.05 steps, 0.02 off). The cash total is the nearest step. Total and step are props from the till, nothing is charged. */
const ProducelineRoundRow = React.forwardRef<HTMLDivElement, ProducelineRoundRowProps>(({ total, step, currency = "$", className, ...props }, ref) => {
  const cash = Math.round(total / step) * step;
  const diff = Math.abs(cash - total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex gap-2">
        <div className="flex-1 rounded-md border-2 border-border bg-card p-2"><p className="text-xs text-muted-foreground">Total</p><p className="text-sm font-semibold text-foreground">{money(total, currency)}</p></div>
        <div className="flex-1 rounded-md border-2 border-foreground bg-card p-2"><p className="text-xs text-muted-foreground">Cash</p><p className="text-sm font-semibold text-foreground">{money(cash, currency)}</p></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Total ${money(total, currency)}, cash ${money(cash, currency)} at ${step} steps, ${num(diff)} off`}</p>
    </div>
  );
});
ProducelineRoundRow.displayName = "ProducelineRoundRow";

export { ProducelineRoundRow };
