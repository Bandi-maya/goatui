"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface WindscreenSensorRecalibratedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  recalibrated?: boolean;
}

/** Windscreen sensor recalibrated row: the sensor and whether it is recalibrated. */
export const WindscreenSensorRecalibratedRow = React.forwardRef<HTMLDivElement, WindscreenSensorRecalibratedRowProps>(function WindscreenSensorRecalibratedRow(
  { className, item = "Rain sensor, camera bracket", note = "Recalibrated with the target board", recalibrated = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", recalibrated ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{recalibrated ? "Recalibrated" : "Not recalibrated"}</span>
    </div>
  );
});
