"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentDaysRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pickup date as YYYY-MM-DD. */
  pickup: string;
  /** Return date as YYYY-MM-DD. */
  returnDate: string;
  /** Price of one hire day. */
  dailyRate: number;
  /** Currency symbol. */
  currency?: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const dayNumber = (s: string) => { const t = Date.parse(`${s}T00:00:00Z`); return Number.isNaN(t) ? null : Math.round(t / 86400000); };

/** A hire days row. The pickup and return dates, one cell for each hire day up to 14, and the cost in words (5 days at $12.00, $60.00). A return before the pickup shows a cross and the destructive frame. Dates and the rate are props from the desk, nothing is charged. */
const TentDaysRow = React.forwardRef<HTMLDivElement, TentDaysRowProps>(({ pickup, returnDate, dailyRate, currency = "$", className, ...props }, ref) => {
  const a = dayNumber(pickup);
  const b = dayNumber(returnDate);
  const days = a === null || b === null ? null : b - a;
  const bad = days !== null && days < 1;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[bad ? "destructive" : "plain"], className)} {...props}>
      <p className="flex justify-between text-xs text-foreground"><span>Pickup <span className="font-semibold">{pickup}</span></span><span>Return <span className="font-semibold">{returnDate}</span></span></p>
      {days !== null && days >= 1 ? <div aria-hidden className="mt-2 flex flex-wrap gap-1">{Array.from({ length: Math.min(14, days) }, (_, i) => <span key={i} className="block h-4 w-4 rounded-md border-2 border-foreground bg-foreground" />)}</div> : null}
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{bad ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{days === null ? "Dates not set" : bad ? "Return is before the pickup" : `${plural(days, "day")} at ${money(dailyRate, currency)}, ${money(days * dailyRate, currency)}`}</p>
    </div>
  );
});
TentDaysRow.displayName = "TentDaysRow";

export { TentDaysRow };
