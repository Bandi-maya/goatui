"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface HairAndMakeupRoomRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  room?: string;
  note?: string;
  booked?: boolean;
}

/** Hair and makeup room row: the prep room for the shoot with its note and whether it is booked. */
export const HairAndMakeupRoomRow = React.forwardRef<HTMLDivElement, HairAndMakeupRoomRowProps>(function HairAndMakeupRoomRow(
  { className, room = "Prep room 2, mirrored stations", note = "Six chairs, steamer and a clothes rail", booked = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{room}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", booked ? "border-primary/40 bg-primary/10 text-primary" : "border-success/40 bg-success/10 text-success")}>{booked ? "Booked" : "Free"}</span>
    </div>
  );
});
