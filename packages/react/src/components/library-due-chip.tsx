"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface LibraryDueChipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  dueDate?: string;
  daysLeft?: number;
  onRenew?: () => void;
}

/** Library due date chip: book, due date with tone by urgency, renew action. */
export const LibraryDueChip = React.forwardRef<HTMLDivElement, LibraryDueChipProps>(function LibraryDueChip(
  { className, title = "The Way of Kings", dueDate = "Dec 4", daysLeft = 5, onRenew, ...props }, ref
) {
  const overdue = daysLeft < 0;
  const soon = !overdue && daysLeft <= 3;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-2.5 rounded-full border px-3 py-1.5", overdue ? "border-destructive/40 bg-destructive/5" : soon ? "border-warning/40 bg-warning/5" : "border-border bg-card", className)} {...props}>
      <span className="min-w-0 flex-1 break-words text-sm text-foreground">{title}</span>
      <span className={cn("shrink-0 text-xs font-medium tabular-nums", overdue ? "text-destructive" : soon ? "text-warning" : "text-muted-foreground")}>
        {overdue ? `${Math.abs(daysLeft)}d overdue` : daysLeft === 0 ? "due today" : `due ${dueDate} (${daysLeft}d)`}
      </span>
      <button type="button" onClick={onRenew} className={cn("shrink-0 rounded-full bg-background px-2 py-0.5 text-xs font-medium text-primary hover:bg-muted", FOCUS_RING)}>
        Renew
      </button>
    </div>
  );
});
