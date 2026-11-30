"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockerAssignmentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  lockerNo?: string;
  area?: string;
  until?: string;
  items?: string;
}

/** Locker assignment row: locker number, where it is and how long it is held. */
export const LockerAssignmentRow = React.forwardRef<HTMLDivElement, LockerAssignmentRowProps>(function LockerAssignmentRow(
  { className, lockerNo = "B-214", area = "Base lodge, boot room level", until = "Held until 5:30 PM", items = "Boots and helmet", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-16 shrink-0 rounded-md border border-border bg-muted px-2 py-1 text-center text-sm font-bold tabular-nums text-foreground">{lockerNo}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{area}</p>
        <p className="break-words text-xs text-muted-foreground">{until} · {items}</p>
      </div>
    </div>
  );
});
