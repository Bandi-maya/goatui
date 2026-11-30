"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TrainStatus = "on-time" | "delayed" | "cancelled";

export interface TrainDelayStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Train label, for example 09:30 to Northgate. */
  train: string;
  /** Status, set by the operator feed in the parent. */
  status: TrainStatus;
  /** Scheduled arrival time text. */
  scheduled?: string;
  /** Expected arrival time text, used when delayed. */
  expected?: string;
  /** Reason from the operator. */
  reason?: string;
}

const TW: Record<TrainStatus, string> = { "on-time": "On time", delayed: "Delayed", cancelled: "Cancelled" };
const TB: Record<TrainStatus, string> = { "on-time": "border-success", delayed: "border-warning", cancelled: "border-destructive" };

/** A train delay status row. The train, the status in words (On time, Delayed, Cancelled) with a frame from the success, warning and destructive tokens, the scheduled and expected arrival as text and the operator's reason. The status is a prop, nothing is looked up. */
const TrainDelayStatusRow = React.forwardRef<HTMLDivElement, TrainDelayStatusRowProps>(({ train, status, scheduled, expected, reason, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", TB[status], className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{train}</p><p role="status" className="text-xs font-semibold text-foreground">{TW[status]}</p></div>
    {status !== "cancelled" && scheduled && <p className="text-xs text-muted-foreground">Scheduled arrival {scheduled}{status === "delayed" && expected ? `, expected ${expected}` : ""}</p>}
    {reason && <p className="break-words text-xs text-muted-foreground">{reason}</p>}
  </div>
));
TrainDelayStatusRow.displayName = "TrainDelayStatusRow";

export { TrainDelayStatusRow };
