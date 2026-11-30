"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface AuthorEventTimeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  day?: string;
  time?: string;
  venue?: string;
  soldOut?: boolean;
}

/** Author event time row: when the author talks and signs, where, and whether seats are still open. */
export const AuthorEventTimeRow = React.forwardRef<HTMLDivElement, AuthorEventTimeRowProps>(function AuthorEventTimeRow(
  { className, day = "Friday 12 Dec", time = "6:30 PM to 8:00 PM", venue = "Reading nook, ground floor", soldOut = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{day}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{time}</p>
        <p className="break-words text-xs text-muted-foreground">{venue}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", soldOut ? "border-border bg-muted text-muted-foreground" : "border-success/40 bg-success/10 text-success")}>{soldOut ? "Sold out" : "Open"}</span>
    </div>
  );
});
