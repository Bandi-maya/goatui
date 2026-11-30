"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalvageyardTradeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sales to trade accounts today. */
  trade: number;
  /** Sales to walk in customers today. */
  retail: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A trade and retail row. One bar split in two, solid for trade and dashed for retail, each with its word and count, and a line in words (Trade 7 trade, 12 retail, 19 sales). Counts are props from the desk, nothing is advised. */
const SalvageyardTradeRow = React.forwardRef<HTMLDivElement, SalvageyardTradeRowProps>(({ trade, retail, className, ...props }, ref) => {
  const total = trade + retail;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-8 gap-0.5 text-xs font-bold tabular-nums"><span style={{ flexGrow: Math.max(trade, 0.2) }} className="flex basis-0 items-center justify-center rounded-md border-2 border-foreground bg-foreground text-card">{`trade ${trade}`}</span><span style={{ flexGrow: Math.max(retail, 0.2) }} className="flex basis-0 items-center justify-center rounded-md border-2 border-dashed border-foreground text-foreground">{`retail ${retail}`}</span></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Trade ${trade} trade, ${retail} retail, ${plural(total, "sale")}`}</p>
    </div>
  );
});
SalvageyardTradeRow.displayName = "SalvageyardTradeRow";

export { SalvageyardTradeRow };
