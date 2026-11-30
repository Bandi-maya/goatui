"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/ride-utils";

export interface DriverArrivalCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  driverName: string;
  vehicle: string;
  etaMinutes: number;
  status?: "arriving" | "arrived";
  rating?: number;
  onCall?: () => void;
  onMessage?: () => void;
}

const btn = cn("min-h-11 rounded-full bg-secondary px-4 text-sm font-semibold text-secondary-foreground", focusRing);

/** Driver card with a live ETA in words. "Driver has arrived" replaces the ETA once the driver is there. */
const DriverArrivalCard = React.forwardRef<HTMLDivElement, DriverArrivalCardProps>(({ driverName, vehicle, etaMinutes, status = "arriving", rating, onCall, onMessage, className, ...props }, ref) => {
  const eta = status === "arrived" ? "Driver has arrived" : etaMinutes <= 0 ? "Arriving now" : `Arriving in ${Math.round(etaMinutes)} min`;
  return (
    <div ref={ref} className={cn("w-full max-w-[380px] rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-md", className)} {...props}>
      <p role="status" className="text-lg font-semibold">{eta}</p>
      <p className="mt-1 text-sm">{driverName}{rating !== undefined ? <span className="text-muted-foreground"> · {rating.toFixed(1)} rating</span> : null}</p>
      <p className="text-sm text-muted-foreground">{vehicle}</p>
      {onCall || onMessage ? (
        <div className="mt-3 flex gap-2">
          {onCall ? <button type="button" className={btn} onClick={onCall}>Call driver</button> : null}
          {onMessage ? <button type="button" className={btn} onClick={onMessage}>Message driver</button> : null}
        </div>
      ) : null}
    </div>
  );
});
DriverArrivalCard.displayName = "DriverArrivalCard";

export { DriverArrivalCard };
