"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockWarrantyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lock fitted, for example Front door cylinder. */
  lock: string;
  /** Fitted date text. */
  fittedOn: string;
  /** Warranty length in months. */
  months: number;
  /** Days of warranty left. Zero is the last day, negative is expired. Supplied by the parent. */
  daysLeft: number;
  /** Days left at or under which it warns. */
  warnAt?: number;
  /** Called when Start a claim is pressed. Shows while covered. */
  onClaim?: () => void;
}

/** A warranty on lock row. Lock, fitted date and warranty length, the state in words (Covered, 214 days left, Ends in 12 days, Ends today, Expired 3 days ago) with a frame from the success, warning and destructive tokens, and a Start a claim button while covered. Dates come from the parent. */
const LockWarrantyRow = React.forwardRef<HTMLDivElement, LockWarrantyRowProps>(({ lock, fittedOn, months, daysLeft, warnAt = 30, onClaim, className, ...props }, ref) => {
  const d = (n: number) => `${n} ${n === 1 ? "day" : "days"}`;
  const expired = daysLeft < 0, today = daysLeft === 0, soon = daysLeft > 0 && daysLeft <= warnAt;
  const word = expired ? `Expired ${d(-daysLeft)} ago` : today ? "Ends today" : soon ? `Ends in ${d(daysLeft)}` : `Covered, ${d(daysLeft)} left`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", expired ? "border-destructive" : today || soon ? "border-warning" : "border-success", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{lock}</p><p className="text-xs text-muted-foreground">Fitted {fittedOn}, {months} month warranty</p><p role="status" className="mt-0.5 text-xs font-semibold text-foreground">{word}</p></div>
      {!expired && onClaim && <button type="button" onClick={onClaim} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Start a claim</button>}
    </div>
  );
});
LockWarrantyRow.displayName = "LockWarrantyRow";

export { LockWarrantyRow };
