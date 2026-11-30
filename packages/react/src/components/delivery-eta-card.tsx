"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DeliveryEtaCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Preformatted ETA, e.g. "Arriving by 14:35". */
  eta?: string;
  /** Current status line, e.g. "Out for delivery". */
  status?: string;
  /** 0-100 progress along the route. */
  progressPercent?: number;
  /** e.g. "3 stops away". */
  distanceNote?: string;
  courierName?: string;
  onContactCourier?: () => void;
  contactLabel?: string;
}

/** Delivery ETA card: arrival estimate, route progress and courier contact. */
export const DeliveryEtaCard = React.forwardRef<HTMLDivElement, DeliveryEtaCardProps>(function DeliveryEtaCard(
  { className, eta, status, progressPercent, distanceNote, courierName, onContactCourier, contactLabel = "Contact courier", ...props }, ref
) {
  const pct = Math.max(0, Math.min(100, progressPercent ?? 0));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <p className="text-lg font-bold tabular-nums text-foreground">{eta}</p>
      {status && <p className="mt-0.5 text-sm text-muted-foreground">{status}{distanceNote && ` · ${distanceNote}`}</p>}
      {progressPercent != null && (
        <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Delivery progress" className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
        </div>
      )}
      {(courierName || onContactCourier) && (
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3">
          {courierName && <p className="text-sm text-muted-foreground">Courier: <span className="font-medium text-foreground">{courierName}</span></p>}
          {onContactCourier && (
            <button type="button" onClick={onContactCourier} className="text-sm font-medium text-primary transition-colors hover:text-primary/80">
              {contactLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
});
