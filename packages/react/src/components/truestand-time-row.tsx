"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TruestandTimeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Labour in minutes. */
  min: number;
  /** Shop rate for an hour. */
  rate: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A labour charge row. A bar of hour blocks with the last one part filled and a line in words (45 min at $60.00 an hour, $45.00). The charge is the minutes over sixty times the rate. Minutes and rate are props from the stand, nothing is charged. */
const TruestandTimeRow = React.forwardRef<HTMLDivElement, TruestandTimeRowProps>(({ min, rate, currency = "$", className, ...props }, ref) => {
  const hours = Math.max(1, Math.ceil(min / 60));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: hours }, (_, i) => { const share = Math.min(1, Math.max(0, (min - i * 60) / 60)); return <span key={i} className="h-4 flex-1 overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="block h-full bg-foreground" style={{ width: `${share * 100}%` }} /></span>; })}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${min} min at ${money(rate, currency)} an hour, ${money((min / 60) * rate, currency)}`}</p>
    </div>
  );
});
TruestandTimeRow.displayName = "TruestandTimeRow";

export { TruestandTimeRow };
