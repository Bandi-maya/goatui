"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpinDispenser {
  id: string;
  /** Product as written, for example Liquid detergent. */
  name: string;
  /** Percent left from 0 to 100. */
  percent: number;
}

export interface SpinSoapRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dispensers in the shop. */
  dispensers: SpinDispenser[];
  /** Percent below which a dispenser counts as low. */
  lowBelow?: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A dispensers row. Each vending dispenser with a bar for the percent left and the level in words (80% left, 10% left, Low, or Empty), a tick when stocked and a cross when low or empty. A line counts the low ones (1 of 3 dispensers low). Levels and the low mark are props from the shop. */
const SpinSoapRow = React.forwardRef<HTMLDivElement, SpinSoapRowProps>(({ dispensers, lowBelow = 20, className, ...props }, ref) => {
  const low = dispensers.filter((d) => d.percent < lowBelow).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {dispensers.map((d) => { const isLow = d.percent < lowBelow; return (
          <li key={d.id} className={cn("rounded-md border-2 px-2 py-1", isLow ? "border-dashed border-border" : "border-border")}>
            <div className="flex items-center justify-between gap-2 text-xs text-foreground"><span className="text-sm font-semibold">{d.name}</span><span className="inline-flex items-center gap-1 font-semibold">{isLow ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{d.percent <= 0 ? "Empty" : isLow ? `Low, ${d.percent}% left` : `${d.percent}% left`}</span></div>
            <div aria-hidden className="mt-1 h-2 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${Math.min(100, Math.max(0, d.percent))}%` }} /></div>
          </li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{low} of {plural(dispensers.length, "dispenser")} low</p>
    </div>
  );
});
SpinSoapRow.displayName = "SpinSoapRow";

export { SpinSoapRow };
