"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RefundDecision = "pending" | "approved" | "declined";

export interface RefundRequestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue"> {
  /** Student name. */
  student: string;
  /** Course the refund is for. */
  course: string;
  /** Amount with currency symbol, for example $49. */
  amount: string;
  /** Days since the purchase. Supplied by the parent. */
  daysSincePurchase: number;
  /** Refund window in days. */
  windowDays?: number;
  /** Reason the student gave. */
  reason: string;
  /** Controlled decision. */
  decision?: RefundDecision;
  /** Initial decision when uncontrolled. */
  defaultDecision?: RefundDecision;
  /** Called when a decision is made. */
  onDecisionChange?: (decision: RefundDecision) => void;
}

/** A refund request row. Student, course and amount, the reason, whether the request is inside the refund window in words, and Approve refund and Decline buttons. A decision is written out and the buttons go away. Controlled or uncontrolled. */
const RefundRequestRow = React.forwardRef<HTMLDivElement, RefundRequestRowProps>(({ student, course, amount, daysSincePurchase, windowDays = 30, reason, decision, defaultDecision = "pending", onDecisionChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<RefundDecision>(defaultDecision);
  const d = decision ?? inner;
  const set = (n: RefundDecision) => { if (decision === undefined) setInner(n); onDecisionChange?.(n); };
  const inside = daysSincePurchase <= windowDays;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", d === "pending" ? "border-foreground" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{student}</p><p className="text-sm font-bold tabular-nums text-foreground">{amount}</p></div>
      <p className="text-xs text-muted-foreground">{course}, bought {daysSincePurchase} {daysSincePurchase === 1 ? "day" : "days"} ago</p>
      <p className="mt-1.5 break-words text-sm text-foreground">{reason}</p>
      <p className={cn("mt-1.5 inline-flex rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", inside ? "border-border bg-muted text-foreground" : "border-dashed border-foreground text-foreground")}>{inside ? `Inside the ${windowDays} day window` : `Outside the ${windowDays} day window`}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {d === "pending" ? (<><button type="button" onClick={() => set("approved")} className="min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-xs font-semibold text-background transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Approve refund</button><button type="button" onClick={() => set("declined")} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Decline</button></>) : (<p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d === "approved" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{d === "approved" ? "Refund approved" : "Refund declined"}</p>)}
      </div>
    </div>
  );
});
RefundRequestRow.displayName = "RefundRequestRow";

export { RefundRequestRow };
