"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

/** Vehicle transport for the move: route, carrier and where it is. */
export interface VehicleShipmentRowProps extends React.HTMLAttributes<HTMLDivElement> {
  vehicle?: string;
  fromCity?: string;
  toCity?: string;
  carrier?: string;
  statusLabel?: string;
  statusTone?: "in-transit" | "booked" | "delivered";
}

const TONE = {
  "in-transit": "bg-primary/10 text-primary",
  booked: "bg-warning/10 text-warning",
  delivered: "bg-success/10 text-success",
} as const;

export const VehicleShipmentRow = React.forwardRef<HTMLDivElement, VehicleShipmentRowProps>(
  function VehicleShipmentRow(
    {
      className,
      vehicle = "Activa 5G, TS09 AB 1234",
      fromCity = "Hyderabad",
      toCity = "Bengaluru",
      carrier = "Sample Movers",
      statusLabel = "In transit, arrives 2 Jan",
      statusTone = "in-transit",
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          <p className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">{vehicle}</p>
          <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-xs", TONE[statusTone])}>{statusLabel}</span>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>{fromCity}</span>
          <ArrowRightIcon className="h-3 w-3" />
          <span>{toCity}</span>
          <span className="text-border">|</span>
          <span>{carrier}</span>
        </p>
        <p className="mt-2 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          Photograph the odometer and existing scratches before pickup.
        </p>
      </div>
    );
  }
);

export default VehicleShipmentRow;
