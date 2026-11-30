"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TuckshopTakingsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Takings by day. */
  days: TuckshopTakingsDay[];
  /** Currency symbol shown before each amount. Defaults to $. */
  currency?: string;
}

export interface TuckshopTakingsDay {
  id: string;
  /** Day as written. */
  label: string;
  /** Takings of the day. */
  amount: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A day takings row. A joined strip with a cell for each day showing the amount with a bar sized by it, and a line in words (Takings 5 days, $190.00 in all, best Fri $52.00). Amounts are props from the desk, nothing is advised. */
const TuckshopTakingsRow = React.forwardRef<HTMLDivElement, TuckshopTakingsRowProps>(({ days, currency = "$", className, ...props }, ref) => {
  const total = days.reduce((a, d) => a + d.amount, 0);
  const best = days.reduce((a, d) => (d.amount > a.amount ? d : a), days[0] ?? { id: "", label: "", amount: 0 });
  const top = Math.max(1, ...days.map((d) => d.amount));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex rounded-md border-2 border-foreground">{days.map((d) => (<li key={d.id} className="flex flex-1 flex-col items-center justify-end gap-0.5 border-r-2 border-foreground px-1 py-1 text-xs font-bold tabular-nums text-foreground last:border-r-0"><span className="block w-4 rounded-md bg-foreground" style={{ height: `${4 + (d.amount / top) * 28}px` }} /><span>{d.label}</span><span className="text-[10px]">{d.amount}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{days.length === 0 ? "Takings none yet" : `Takings ${plural(days.length, "day")}, ${money(total, currency)} in all, best ${best.label} ${money(best.amount, currency)}`}</p>
    </div>
  );
});
TuckshopTakingsRow.displayName = "TuckshopTakingsRow";

export { TuckshopTakingsRow };
