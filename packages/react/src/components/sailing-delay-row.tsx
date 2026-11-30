"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SailingStatus = "on-time" | "delayed" | "cancelled";

export interface SailingDelayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sailing label, for example 10:30 Harbour Quay. */
  sailing: string;
  /** Status, set by the operator feed in the parent. */
  status: SailingStatus;
  /** Delay in minutes, used when delayed. */
  delayMinutes?: number;
  /** New departure time text, used when delayed. */
  newDeparture?: string;
  /** Note from the operator. */
  note?: string;
}

const SW: Record<SailingStatus, string> = { "on-time": "On time", delayed: "Delayed", cancelled: "Cancelled" };
const SBD: Record<SailingStatus, string> = { "on-time": "border-success", delayed: "border-warning", cancelled: "border-destructive" };

/** A sailing status delay row. The sailing, the status in words (On time, Delayed by 25 min, Cancelled) with a frame from the success, warning and destructive tokens, the new departure text and an operator note. The status is a prop, nothing is looked up. */
const SailingDelayRow = React.forwardRef<HTMLDivElement, SailingDelayRowProps>(({ sailing, status, delayMinutes, newDeparture, note, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", SBD[status], className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{sailing}</p><p role="status" className="text-xs font-semibold text-foreground">{status === "delayed" && delayMinutes !== undefined ? `Delayed by ${delayMinutes} min` : SW[status]}</p></div>
    {status === "delayed" && newDeparture && <p className="text-xs text-muted-foreground">Now departing {newDeparture}</p>}
    {note && <p className="break-words text-xs text-muted-foreground">{note}</p>}
  </div>
));
SailingDelayRow.displayName = "SailingDelayRow";

export { SailingDelayRow };
