"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type DispatchState = "searching" | "assigned" | "arriving" | "arrived";

export interface DriverAssignedStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  driver?: string;
  vehicle?: string;
  plate?: string;
  state?: DispatchState;
  etaMinutes?: number;
}

const LABEL: Record<DispatchState, string> = { searching: "Finding a driver", assigned: "Driver assigned", arriving: "Arriving", arrived: "Driver is here" };
const TONE: Record<DispatchState, string> = {
  searching: "border-border bg-muted text-muted-foreground",
  assigned: "border-primary/40 bg-primary/10 text-primary",
  arriving: "border-warning/40 bg-warning/10 text-warning",
  arrived: "border-success/40 bg-success/10 text-success",
};

/** Driver assigned status row: the driver, vehicle and plate, and where dispatch has got to. */
export const DriverAssignedStatusRow = React.forwardRef<HTMLDivElement, DriverAssignedStatusRowProps>(function DriverAssignedStatusRow(
  { className, driver = "Suresh Kumar", vehicle = "White Toyota Etios", plate = "AP 31 CD 4821", state = "assigned", etaMinutes = 6, ...props }, ref
) {
  const searching = state === "searching";
  return (
    <div ref={ref} role={state === "arrived" ? "alert" : undefined} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{searching ? "Looking for a nearby driver" : driver}</p>
        {searching ? null : <p className="break-words text-xs text-muted-foreground">{vehicle} · <span className="tabular-nums">{plate}</span></p>}
        {state === "assigned" || state === "arriving" ? <p className="text-xs tabular-nums text-foreground">{etaMinutes} min away</p> : null}
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[state])}>{LABEL[state]}</span>
    </div>
  );
});
