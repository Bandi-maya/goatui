"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MaintenanceHistoryRowProps extends React.HTMLAttributes<HTMLDivElement> {
  date?: string;
  service?: string;
  shop?: string;
  odometerKm?: number;
  cost?: string;
}

/** Maintenance history row: service, shop, odometer and cost. */
export const MaintenanceHistoryRow = React.forwardRef<HTMLDivElement, MaintenanceHistoryRowProps>(function MaintenanceHistoryRow(
  { className, date = "Oct 12", service = "Brake pads + fluid", shop = "Bosch Car Service", odometerKm = 59800, cost = "Rs 6,400", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className="w-14 shrink-0 text-xs tabular-nums text-muted-foreground">{date}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm text-foreground">{service}</p>
        <p className="break-words text-xs text-muted-foreground">{shop} · {odometerKm.toLocaleString()} km</p>
      </div>
      <span className="shrink-0 text-sm font-medium tabular-nums text-foreground">{cost}</span>
    </div>
  );
});
