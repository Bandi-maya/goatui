"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SettlingInVisitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  date?: string;
  length?: string;
  room?: string;
  completed?: boolean;
}

/** Settling in visit row: a settling in visit with its date, length and whether it has taken place. */
export const SettlingInVisitRow = React.forwardRef<HTMLDivElement, SettlingInVisitRowProps>(function SettlingInVisitRow(
  { className, date = "Tue 2 Dec, 10:00 AM", length = "One hour with a parent", room = "Sunflower room", completed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{date}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{length}</p>
        <p className="break-words text-xs text-muted-foreground">{room}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", completed ? "border-success/40 bg-success/10 text-success" : "border-primary/40 bg-primary/10 text-primary")}>{completed ? "Completed" : "Booked"}</span>
    </div>
  );
});
