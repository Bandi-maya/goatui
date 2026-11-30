"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CounselRoomAvailableRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  room?: string;
  note?: string;
  free?: boolean;
}

/** Counsel room available row: the private room at the pharmacy and whether it is free. */
export const CounselRoomAvailableRow = React.forwardRef<HTMLDivElement, CounselRoomAvailableRowProps>(function CounselRoomAvailableRow(
  { className, room = "Private consultation room", note = "Ask at the counter", free = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{room}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", free ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{free ? "Free" : "In use"}</span>
    </div>
  );
});
