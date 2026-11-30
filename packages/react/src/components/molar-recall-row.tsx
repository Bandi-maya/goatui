"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MolarRecallRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Visit type as written, for example Check-up and clean. */
  visit: string;
  /** Last visit date as written. */
  lastVisit: string;
  /** Due date as written. */
  dueOn: string;
  /** Days until due, from the clinic. Negative once overdue. */
  daysLeft: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A recall row. The visit type, the last visit and the due date, and the state in words with a frame and a mark (Due in 20 days, Due today, 12 days overdue). The overdue frame uses the warning token. The days are a prop from the clinic, nothing is booked or sent. */
const MolarRecallRow = React.forwardRef<HTMLDivElement, MolarRecallRowProps>(({ visit, lastVisit, dueOn, daysLeft, className, ...props }, ref) => {
  const over = daysLeft < 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{visit}</p>
      <p className="text-xs text-muted-foreground">Last visit {lastVisit}, due {dueOn}</p>
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{over ? `${plural(-daysLeft, "day")} overdue` : daysLeft === 0 ? "Due today" : `Due in ${plural(daysLeft, "day")}`}</p>
    </div>
  );
});
MolarRecallRow.displayName = "MolarRecallRow";

export { MolarRecallRow };
