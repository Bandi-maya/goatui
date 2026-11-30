"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CheckInRoomReadyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  guest?: string;
  room?: string;
  checkInFrom?: string;
  ready?: boolean;
}

/** Check in time and room ready row: an arriving guest, their room and whether it is ready to hand over. */
export const CheckInRoomReadyRow = React.forwardRef<HTMLDivElement, CheckInRoomReadyRowProps>(function CheckInRoomReadyRow(
  { className, guest = "Meera Rao", room = "Room 512, king, sea view", checkInFrom = "Check in from 3 PM", ready = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{guest}</p>
        <p className="break-words text-xs text-muted-foreground">{room}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{checkInFrom}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", ready ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{ready ? "Room ready" : "Being prepared"}</span>
    </div>
  );
});
