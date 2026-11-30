"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PrintStep = 0 | 1 | 2 | 3;

export interface PrintOrderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Order text, for example 3 prints, 8 by 10. */
  order: string;
  /** Client name. */
  client: string;
  /** Step: 0 ordered, 1 at the lab, 2 shipped, 3 delivered. Supplied by the parent. */
  step: PrintStep;
  /** Total in whole currency units. */
  total: number;
  /** Currency symbol. */
  currency?: string;
}

const STEPS = ["Ordered", "At the lab", "Shipped", "Delivered"];

/** A print order row. Order and client with the total, a four step track (Ordered, At the lab, Shipped, Delivered) with the current step named in words, and a success frame once delivered. */
const PrintOrderRow = React.forwardRef<HTMLDivElement, PrintOrderRowProps>(({ order, client, step, total, currency = "$", className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", step === 3 ? "border-success" : "border-border", className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{order}</p><p className="text-sm font-bold tabular-nums text-foreground">{currency}{total}</p></div>
    <p className="text-xs text-muted-foreground">{client}</p>
    <ol className="mt-2 flex gap-1.5">{STEPS.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined} className="min-w-0 flex-1"><span className={cn("block h-2 rounded-md border-2", i <= step ? (step === 3 ? "border-success bg-success" : "border-primary bg-primary") : "border-border bg-card")} /><span className={cn("mt-1 block text-[11px] leading-tight", i === step ? "font-semibold text-foreground" : "text-muted-foreground")}>{s}</span></li>)}</ol>
    <p role="status" className="mt-1.5 text-xs font-semibold text-foreground">{step === 3 ? "Delivered to the client" : `Now: ${STEPS[step]}`}</p>
  </div>
));
PrintOrderRow.displayName = "PrintOrderRow";

export { PrintOrderRow };
