"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface LendingHistoryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  borrower?: string;
  lentOn?: string;
  dueBack?: string;
  overdue?: boolean;
}

/** Lending history row: who has your copy and when it is due back. */
export const LendingHistoryRow = React.forwardRef<HTMLDivElement, LendingHistoryRowProps>(function LendingHistoryRow(
  { className, title = "Winterlight", borrower = "Theo Ashwell", lentOn = "Nov 9", dueBack = "Dec 1", overdue = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <InitialsAvatar name={borrower} size={28} />
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{title}</p>
        <p className="break-words text-xs text-muted-foreground">Lent to {borrower} on {lentOn}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className={cn("text-xs font-medium", overdue ? "text-destructive" : "text-foreground")}>
          {overdue ? "Overdue" : "Due back"}
        </p>
        <p className="text-xs tabular-nums text-muted-foreground">{dueBack}</p>
      </div>
    </div>
  );
});
