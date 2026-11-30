"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SeasonStatus = "open" | "closing-soon" | "closed";

export interface SeasonClosureNoticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Water and species the notice covers. */
  subject: string;
  /** Season status. Supplied by the parent. */
  status: SeasonStatus;
  /** Date range text, for example Closed 1 Mar to 31 May. */
  dates: string;
  /** Days until the closure, for closing soon. */
  daysUntil?: number;
}

/** A season closure notice row. The water and species, the status in words (Open, Closes in 9 days, Closed) with a frame from the success, warning and destructive tokens, the dates, and a fixed line to check the current official rules. Closed is announced as an alert. */
const SeasonClosureNoticeRow = React.forwardRef<HTMLDivElement, SeasonClosureNoticeRowProps>(({ subject, status, dates, daysUntil, className, ...props }, ref) => {
  const word = status === "closed" ? "Closed" : status === "closing-soon" ? (daysUntil !== undefined ? `Closes in ${daysUntil} ${daysUntil === 1 ? "day" : "days"}` : "Closing soon") : "Open";
  return (
    <div ref={ref} role={status === "closed" ? "alert" : "status"} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", status === "closed" ? "border-destructive" : status === "closing-soon" ? "border-warning" : "border-success", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{subject}</p><p className="text-xs font-semibold text-foreground">{word}</p></div>
      <p className="text-xs text-muted-foreground">{dates}</p>
      <p className="mt-0.5 text-xs text-foreground">Check the current official rules before you fish.</p>
    </div>
  );
});
SeasonClosureNoticeRow.displayName = "SeasonClosureNoticeRow";

export { SeasonClosureNoticeRow };
