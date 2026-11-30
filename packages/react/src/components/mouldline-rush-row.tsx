"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MouldlineRushRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days left before the date the customer needs it. */
  daysLeft: number;
  /** Days the shop normally needs. */
  leadDays: number;
  /** Rush fee the shop lists. */
  fee: number;
  /** Currency symbol. */
  currency?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A rush job row. Two bars, the days the shop normally needs and the days left, and a line in words (Normal lead, 7 days left, 5 day lead, or Rush job, 3 days short of the 5 day lead, rush fee $20.00). The frame turns to the warning token for a rush. Days and fee are props from the counter, nothing is charged. */
const MouldlineRushRow = React.forwardRef<HTMLDivElement, MouldlineRushRowProps>(({ daysLeft, leadDays, fee, currency = "$", className, ...props }, ref) => {
  const rush = daysLeft < leadDays;
  const top = Math.max(daysLeft, leadDays, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[rush ? "warning" : "plain"], className)} {...props}>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3"><span className="w-16 text-xs font-semibold text-foreground">Lead</span><span className="h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(leadDays / top) * 70}%` }} /></div>
        <div className="flex items-center gap-3"><span className="w-16 text-xs font-semibold text-foreground">Left</span><span className="h-3 rounded-md border-2 border-foreground bg-card" style={{ width: `${(Math.max(daysLeft, 0) / top) * 70}%`, minWidth: "0.25rem" }} /></div>
      </div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{rush ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{rush ? `Rush job, ${plural(leadDays - Math.max(daysLeft, 0), "day")} short of the ${leadDays} day lead, rush fee ${money(fee, currency)}` : `Normal lead, ${plural(daysLeft, "day")} left, ${leadDays} day lead`}</p>
    </div>
  );
});
MouldlineRushRow.displayName = "MouldlineRushRow";

export { MouldlineRushRow };
