"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GuestOvernightNoticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  guest?: string;
  nights?: number;
  host?: string;
  shared?: boolean;
}

/** Guest and overnight notice row: a guest staying over, the nights and whether housemates have been told. */
export const GuestOvernightNoticeRow = React.forwardRef<HTMLDivElement, GuestOvernightNoticeRowProps>(function GuestOvernightNoticeRow(
  { className, guest = "Meera, visiting friend", nights = 2, host = "Hosted by Arjun, room 3", shared = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{guest}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{nights} {nights === 1 ? "night" : "nights"}</p>
        <p className="break-words text-xs text-muted-foreground">{host}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", shared ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{shared ? "Housemates told" : "Not shared"}</span>
    </div>
  );
});
