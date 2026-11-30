"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type HousekeepingStatus = "requested" | "on-the-way" | "done";

export interface GuestRequestHousekeepingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  request?: string;
  room?: string;
  status?: HousekeepingStatus;
}

const LABEL: Record<HousekeepingStatus, string> = { requested: "Requested", "on-the-way": "On the way", done: "Done" };
const TONE: Record<HousekeepingStatus, string> = {
  requested: "border-warning/40 bg-warning/10 text-warning",
  "on-the-way": "border-primary/40 bg-primary/10 text-primary",
  done: "border-success/40 bg-success/10 text-success",
};

/** Guest request housekeeping row: a guest asking for towels, a clean or a fix, and where it stands. */
export const GuestRequestHousekeepingRow = React.forwardRef<HTMLDivElement, GuestRequestHousekeepingRowProps>(function GuestRequestHousekeepingRow(
  { className, request = "Two extra towels and a baby cot", room = "Room 512", status = "requested", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{request}</p>
        <p className="text-xs text-muted-foreground">{room}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[status])}>{LABEL[status]}</span>
    </div>
  );
});
