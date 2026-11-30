"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShipmentSummaryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  trackingNumber?: string;
  carrier?: string;
  origin?: string;
  destination?: string;
  service?: string;
  weight?: string;
  pieces?: number;
  /** Current status label, e.g. "In transit". */
  status?: string;
  statusTone?: "default" | "success" | "warning" | "destructive";
  onCopyTracking?: () => void;
}

const TONE: Record<string, string> = {
  default: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  destructive: "bg-destructive/10 text-destructive",
};

/** Shipment summary: tracking number, route endpoints, service facts and status. */
export const ShipmentSummary = React.forwardRef<HTMLDivElement, ShipmentSummaryProps>(function ShipmentSummary(
  { className, trackingNumber, carrier, origin, destination, service, weight, pieces, status, statusTone = "default", onCopyTracking, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{carrier}</p>
          <p className="font-mono text-sm font-semibold tabular-nums text-foreground break-all">{trackingNumber}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {status && <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", TONE[statusTone])}>{status}</span>}
          {onCopyTracking && (
            <button type="button" onClick={onCopyTracking} className="text-xs font-medium text-primary transition-colors hover:text-primary/80">Copy</button>
          )}
        </div>
      </div>
      {(origin || destination) && (
        <div className="mt-4 flex items-center gap-2 text-sm">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">From</p>
            <p className="truncate font-medium text-foreground">{origin}</p>
          </div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4 shrink-0 text-muted-foreground" aria-hidden><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
          <div className="min-w-0 flex-1 text-right">
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">To</p>
            <p className="truncate font-medium text-foreground">{destination}</p>
          </div>
        </div>
      )}
      {(service || weight || pieces != null) && (
        <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-3 text-sm">
          {service && <div><dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Service</dt><dd className="font-medium text-foreground">{service}</dd></div>}
          {weight && <div><dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Weight</dt><dd className="font-medium tabular-nums text-foreground">{weight}</dd></div>}
          {pieces != null && <div><dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Pieces</dt><dd className="font-medium tabular-nums text-foreground">{pieces}</dd></div>}
        </dl>
      )}
    </div>
  );
});
