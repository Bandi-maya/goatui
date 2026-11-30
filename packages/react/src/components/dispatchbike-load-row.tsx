"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DispatchbikeLoadRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weight of each parcel in the bag in kilograms. */
  parcels: number[];
  /** Most the bag may carry in kilograms. */
  limitKg: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const num = (n: number) => Number(n.toFixed(1));

/** A bag load row. One block per parcel sized by its weight against the bag limit, and a line in words (Bag 7.5 kg of 10 kg, 2.5 kg spare, or Bag 11 kg of 10 kg, 1 kg over). The frame turns to the destructive token when over. Weights are props from the desk, nothing is advised. */
const DispatchbikeLoadRow = React.forwardRef<HTMLDivElement, DispatchbikeLoadRowProps>(({ parcels, limitKg, className, ...props }, ref) => {
  const total = parcels.reduce((a, b) => a + b, 0);
  const over = total > limitKg;
  const scale = Math.max(total, limitKg, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "destructive" : "plain"], className)} {...props}>
      <div aria-hidden className="flex h-5 w-full overflow-hidden rounded-md border-2 border-foreground bg-card">{parcels.map((p, i) => (<span key={i} className="h-full border-r-2 border-card bg-foreground" style={{ width: `${(p / scale) * 100}%` }} />))}</div>
      <div aria-hidden className="relative mt-1 h-2"><span className="absolute top-0 h-2 w-0.5 bg-foreground" style={{ left: `${(limitKg / scale) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Bag ${num(total)} kg of ${limitKg} kg, ${num(total - limitKg)} kg over` : `Bag ${num(total)} kg of ${limitKg} kg, ${num(limitKg - total)} kg spare`}</p>
    </div>
  );
});
DispatchbikeLoadRow.displayName = "DispatchbikeLoadRow";

export { DispatchbikeLoadRow };
