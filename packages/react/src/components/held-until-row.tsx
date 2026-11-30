"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HeldUntilRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item name. */
  item: string;
  /** Held until date text. */
  until: string;
  /** Days left on the hold. Zero is today, negative means the hold ended. Supplied by the parent. */
  daysLeft: number;
  /** Days left at or under which it warns. Defaults to 3. */
  warnAt?: number;
}

/** A held until date row. The item and the date with the days left in words (Held for 6 more days, Held until today, Hold ended 2 days ago). A plain, warning or dashed frame, and a Collect soon mark when the warning range is reached. The parent keeps the clock. */
const HeldUntilRow = React.forwardRef<HTMLDivElement, HeldUntilRowProps>(({ item, until, daysLeft, warnAt = 3, className, ...props }, ref) => {
  const ended = daysLeft < 0;
  const warn = !ended && daysLeft <= warnAt;
  const d = Math.abs(daysLeft);
  const words = ended ? `Hold ended ${d} ${d === 1 ? "day" : "days"} ago` : daysLeft === 0 ? "Held until today" : `Held for ${d} more ${d === 1 ? "day" : "days"}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", ended ? "border-dashed border-border" : warn ? "border-warning" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{item}</p>{warn && <span className="text-xs font-semibold text-foreground">Collect soon</span>}</div>
      <p className="text-xs text-muted-foreground">Held until {until}</p>
      <p role="status" className="text-xs font-semibold text-foreground">{words}</p>
    </div>
  );
});
HeldUntilRow.displayName = "HeldUntilRow";

export { HeldUntilRow };
