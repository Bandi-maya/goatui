"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DriverStatus = "assigned" | "on-way" | "arrived";

export interface DriverOnTheWayTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Driver name. */
  driver: string;
  /** Driver status, set by the parent. */
  status: DriverStatus;
  /** Minutes until arrival. Supplied by the parent. */
  minutes?: number;
  /** Stops before yours. */
  stopsAway?: number;
}

/** A driver on the way tile. The driver, and a state in words (Driver assigned, On the way, Driver has arrived) with the minutes in large type while on the way and the stops before yours, framed with the plain, primary and success tokens. The estimate comes from the parent, the tile does not tick. */
const DriverOnTheWayTile = React.forwardRef<HTMLDivElement, DriverOnTheWayTileProps>(({ driver, status, minutes, stopsAway, className, ...props }, ref) => (
  <div ref={ref} role="status" className={cn("w-full max-w-xs rounded-md border-2 bg-card p-3", status === "arrived" ? "border-success" : status === "on-way" ? "border-primary" : "border-border", className)} {...props}>
    <p className="text-xs text-muted-foreground">{driver}</p>
    {status === "on-way" && minutes !== undefined ? <p className="mt-0.5 text-3xl font-semibold leading-none text-foreground">{minutes}<span className="ml-1 text-sm font-semibold">min</span></p> : <p className="mt-0.5 text-2xl font-semibold leading-none text-foreground">{status === "arrived" ? "Here" : "Assigned"}</p>}
    <p className="mt-1 text-xs font-semibold text-foreground">{status === "arrived" ? "Driver has arrived" : status === "on-way" ? "On the way" : "Driver assigned"}</p>
    {status !== "arrived" && stopsAway !== undefined && <p className="text-xs text-muted-foreground">{stopsAway === 0 ? "You are the next stop" : `${stopsAway} ${stopsAway === 1 ? "stop" : "stops"} before yours`}</p>}
  </div>
));
DriverOnTheWayTile.displayName = "DriverOnTheWayTile";

export { DriverOnTheWayTile };
