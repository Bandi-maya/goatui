"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type PickupState = "booked" | "driver-waiting" | "completed";

export interface GroundTransportPickupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  mode?: string;
  meetPoint?: string;
  time?: string;
  state?: PickupState;
}

const LABEL: Record<PickupState, string> = { booked: "Booked", "driver-waiting": "Driver waiting", completed: "Completed" };
const TONE: Record<PickupState, string> = {
  booked: "border-primary/40 bg-primary/10 text-primary",
  "driver-waiting": "border-success/40 bg-success/10 text-success",
  completed: "border-border bg-muted text-muted-foreground",
};

/** Ground transport pickup row: the car, taxi or train that takes you from the airport, with the meeting point and time. */
export const GroundTransportPickupRow = React.forwardRef<HTMLDivElement, GroundTransportPickupRowProps>(function GroundTransportPickupRow(
  { className, mode = "Pre booked car", meetPoint = "Arrivals hall, door 4, pillar C", time = "Pickup 7:40 PM", state = "booked", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{mode}</p>
        <p className="break-words text-xs text-muted-foreground">{meetPoint}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{time}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[state])}>{LABEL[state]}</span>
    </div>
  );
});
