"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

/** Vehicle-to-load: run the house off the car, with hours of backup remaining. */
export interface VehicleToLoadRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  batteryPct?: number;
  backupHours?: number;
  floorPct?: number;
  onToggle?: (exporting: boolean) => void;
}

export const VehicleToLoadRow = React.forwardRef<HTMLDivElement, VehicleToLoadRowProps>(
  function VehicleToLoadRow(
    {
      className,
      batteryPct = 82,
      backupHours = 9,
      floorPct = 20,
      onToggle,
      ...props
    },
    ref
  ) {
    const [exporting, setExporting] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          exporting ? "border-primary/50" : "border-border",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Vehicle to load</p>
          <span
            role="status"
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              exporting ? "bg-primary/10 text-primary" : "bg-border text-muted-foreground"
            )}
          >
            {exporting ? "Powering the house" : "Standby"}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">
          Battery {batteryPct}% ·{" "}
          <span className="font-medium text-foreground">~{backupHours} h</span> of home backup,
          stops at {floorPct}%
        </p>
        <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
          Car <ArrowRightIcon className="h-3 w-3" /> fridge, lights, fans, Wi-Fi
        </p>
        <div className="mt-3">
          <button
            type="button"
            aria-pressed={exporting}
            onClick={() => {
              const next = !exporting;
              setExporting(next);
              onToggle?.(next);
            }}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              exporting
                ? "border border-border bg-transparent text-foreground"
                : "bg-primary text-primary-foreground"
            )}
          >
            {exporting ? "Stop export" : "Start export"}
          </button>
        </div>
      </div>
    );
  }
);

export default VehicleToLoadRow;
