"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FollowUpVisitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Reason for the visit, for example Check new door closer. */
  reason: string;
  /** Visit date text. */
  date: string;
  /** Technician name. */
  technician?: string;
  /** Days until the visit. Zero is today, negative is overdue. Supplied by the parent. */
  daysUntil: number;
  /** Called when Reschedule is pressed. */
  onReschedule?: () => void;
}

/** A follow up visit row. Reason, date and technician, the state in words (In 5 days, Today, Overdue by 2 days) with a frame from the plain, warning and destructive tokens, and a Reschedule button. */
const FollowUpVisitRow = React.forwardRef<HTMLDivElement, FollowUpVisitRowProps>(({ reason, date, technician, daysUntil, onReschedule, className, ...props }, ref) => {
  const d = (n: number) => `${n} ${n === 1 ? "day" : "days"}`;
  const late = daysUntil < 0, today = daysUntil === 0;
  const word = late ? `Overdue by ${d(-daysUntil)}` : today ? "Today" : `In ${d(daysUntil)}`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", late ? "border-destructive" : today ? "border-warning" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{reason}</p><p className="text-xs text-muted-foreground">{date}{technician ? `, ${technician}` : ""}</p><p role="status" className="mt-0.5 text-xs font-semibold text-foreground">{word}</p></div>
      {onReschedule && <button type="button" onClick={onReschedule} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Reschedule</button>}
    </div>
  );
});
FollowUpVisitRow.displayName = "FollowUpVisitRow";

export { FollowUpVisitRow };
