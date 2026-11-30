"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProducelineChangeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Amount due. */
  due: number;
  /** Cash handed over. */
  tendered: number;
  /** Currency symbol. */
  currency?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A cash change row. Two bars, the amount due and the cash handed over, and a line in words (Tendered $20.00, due $13.40, change $6.60, or Tendered $10.00, due $13.40, $3.40 short). The frame turns to the warning token when short. Amounts are props from the till, nothing is charged. */
const ProducelineChangeRow = React.forwardRef<HTMLDivElement, ProducelineChangeRowProps>(({ due, tendered, currency = "$", className, ...props }, ref) => {
  const short = tendered < due;
  const top = Math.max(due, tendered, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[short ? "warning" : "plain"], className)} {...props}>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3"><span className="w-16 text-xs font-semibold text-foreground">Due</span><span className="h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(due / top) * 70}%` }} /></div>
        <div className="flex items-center gap-3"><span className="w-16 text-xs font-semibold text-foreground">Given</span><span className={cn("h-3 rounded-md border-2 border-foreground bg-card", short && "border-dashed")} style={{ width: `${(tendered / top) * 70}%`, minWidth: "0.25rem" }} /></div>
      </div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{short ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{short ? `Tendered ${money(tendered, currency)}, due ${money(due, currency)}, ${money(due - tendered, currency)} short` : `Tendered ${money(tendered, currency)}, due ${money(due, currency)}, change ${money(tendered - due, currency)}`}</p>
    </div>
  );
});
ProducelineChangeRow.displayName = "ProducelineChangeRow";

export { ProducelineChangeRow };
