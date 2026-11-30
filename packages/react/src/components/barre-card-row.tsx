"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarreCardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Last four digits of the card on file. */
  last4: string;
  /** Expiry month, 1 to 12. */
  expiryMonth: number;
  /** Expiry year, four digits. */
  expiryYear: number;
  /** Current month, 1 to 12. Supplied by the parent. */
  nowMonth: number;
  /** Current year, four digits. Supplied by the parent. */
  nowYear: number;
  /** Months left at or under which the frame turns to warning. Defaults to 2. */
  warnMonths?: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A card on file row. The last four digits and the expiry (Card ending 4821, expires 03/2027) and the months left in words (14 months left, Expires this month, Expired 2 months ago) with a frame from the plain, warning and destructive tokens and a mark. Dates are props from the parent, no card number is ever shown. */
const BarreCardRow = React.forwardRef<HTMLDivElement, BarreCardRowProps>(({ last4, expiryMonth, expiryYear, nowMonth, nowYear, warnMonths = 2, className, ...props }, ref) => {
  const d = (expiryYear - nowYear) * 12 + (expiryMonth - nowMonth);
  const word = d > 0 ? `${plural(d, "month")} left` : d === 0 ? "Expires this month" : `Expired ${plural(-d, "month")} ago`;
  const mm = String(expiryMonth).padStart(2, "0");
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d < 0 ? "destructive" : d <= warnMonths ? "warning" : "plain"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{`Card ending ${last4}`}</p>
      <p className="text-xs text-muted-foreground">{`Expires ${mm}/${expiryYear}`}</p>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : d <= warnMonths ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{word}</p>
    </div>
  );
});
BarreCardRow.displayName = "BarreCardRow";

export { BarreCardRow };
