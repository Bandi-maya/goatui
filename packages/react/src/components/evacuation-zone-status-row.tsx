"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type EvacuationStatus = "normal" | "warning" | "order";

export interface EvacuationZoneStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  zone?: string;
  area?: string;
  status?: EvacuationStatus;
  onViewMap?: () => void;
}

const LABEL: Record<EvacuationStatus, string> = { normal: "No action", warning: "Be ready", order: "Leave now" };
const TONE: Record<EvacuationStatus, string> = {
  normal: "border-success/40 bg-success/10 text-success",
  warning: "border-warning/40 bg-warning/10 text-warning",
  order: "border-destructive/40 bg-destructive/10 text-destructive",
};

/** Evacuation zone status row: one zone with its current action level and a map link. */
export const EvacuationZoneStatusRow = React.forwardRef<HTMLDivElement, EvacuationZoneStatusRowProps>(function EvacuationZoneStatusRow(
  { className, zone = "Zone 14", area = "Pine Ridge and Cedar Flats", status = "warning", onViewMap, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{zone}</p>
        <p className="break-words text-xs text-muted-foreground">{area}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[status])}>{LABEL[status]}</span>
      <button type="button" onClick={onViewMap} className={cn("shrink-0 rounded-md border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Map</button>
    </div>
  );
});
