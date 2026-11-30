"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface BoardingGroupCallRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  group?: string;
  lane?: string;
  called?: boolean;
}

/** Boarding group call row: your boarding group, the lane to use and whether it has been called. */
export const BoardingGroupCallRow = React.forwardRef<HTMLDivElement, BoardingGroupCallRowProps>(function BoardingGroupCallRow(
  { className, group = "Group 3", lane = "Lane B, main cabin", called = false, ...props }, ref
) {
  return (
    <div ref={ref} role={called ? "alert" : undefined} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{group}</p>
        <p className="break-words text-xs text-muted-foreground">{lane}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", called ? "border-success bg-success text-success-foreground" : "border-border bg-muted text-muted-foreground")}>{called ? "Now boarding" : "Not called yet"}</span>
    </div>
  );
});
