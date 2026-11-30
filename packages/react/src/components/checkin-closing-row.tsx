"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CheckinClosingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sailing label. */
  sailing: string;
  /** Minutes until check in closes, negative when closed. Supplied by the parent. */
  minutesLeft: number;
  /** Minutes left at or under which it warns. Defaults to 20. */
  warnAt?: number;
  /** Closing time text from the operator. */
  closesAt?: string;
}

const span = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

/** A check in closing row. The sailing, the state in words (Check in open, 1 h 20 min left, Closing soon, 12 min left, Check in closed) with a frame from the success, warning and destructive tokens, and the closing time text. The minutes are a prop, no clock is read. */
const CheckinClosingRow = React.forwardRef<HTMLDivElement, CheckinClosingRowProps>(({ sailing, minutesLeft, warnAt = 20, closesAt, className, ...props }, ref) => {
  const closed = minutesLeft < 0;
  const warn = !closed && minutesLeft <= warnAt;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", closed ? "border-destructive" : warn ? "border-warning" : "border-success", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{sailing}</p>
      <p role="status" className="text-xs font-semibold text-foreground">{closed ? "Check in closed" : warn ? `Closing soon, ${span(minutesLeft)} left` : `Check in open, ${span(minutesLeft)} left`}</p>
      {closesAt && <p className="text-xs text-muted-foreground">Closes {closesAt}</p>}
    </div>
  );
});
CheckinClosingRow.displayName = "CheckinClosingRow";

export { CheckinClosingRow };
