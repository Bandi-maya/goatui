"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface GroupLocationCheckInRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  person?: string;
  place?: string;
  minutesAgo?: number;
  overdueAfter?: number;
  onPing?: () => void;
}

/** Group location check-in row: where a group member last checked in, with a ping action when overdue. */
export const GroupLocationCheckInRow = React.forwardRef<HTMLDivElement, GroupLocationCheckInRowProps>(function GroupLocationCheckInRow(
  { className, person = "Karthik", place = "Mid station, Blue Sky run", minutesAgo = 12, overdueAfter = 45, onPing, ...props }, ref
) {
  const overdue = minutesAgo >= overdueAfter;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{person} · {place}</p>
        <p className={cn("text-xs tabular-nums", overdue ? "text-destructive" : "text-muted-foreground")}>{overdue ? "No check-in for " : "Checked in "}{minutesAgo} min{overdue ? "" : " ago"}</p>
      </div>
      {overdue ? (
        <button type="button" onClick={onPing} className={cn("shrink-0 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Ping</button>
      ) : null}
    </div>
  );
});
