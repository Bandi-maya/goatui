"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface FlightDelayBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onAction"> {
  flightNumber?: string;
  /** e.g. "Delayed 1 h 40 m". */
  delayLine?: string;
  /** Preformatted, e.g. "New departure 08:00". */
  newTimeLine?: string;
  reason?: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

/** Flight delay banner: delay, new time, reason and a rebook or manage action. */
export const FlightDelayBanner = React.forwardRef<HTMLDivElement, FlightDelayBannerProps>(function FlightDelayBanner(
  { className, flightNumber, delayLine, newTimeLine, reason, actionLabel = "See options", onAction, onDismiss, ...props }, ref
) {
  return (
    <div ref={ref} role="alert" className={cn("w-full max-w-lg rounded-xl border border-warning/40 bg-warning/10 p-4", className)} {...props}>
      <div className="flex items-start gap-3">
        <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-warning/20 text-warning">!</span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">{flightNumber && <span className="tabular-nums">{flightNumber} · </span>}{delayLine}</p>
          {newTimeLine && <p className="text-sm tabular-nums text-foreground">{newTimeLine}</p>}
          {reason && <p className="mt-0.5 text-xs text-muted-foreground">{reason}</p>}
          {(onAction || onDismiss) && (
            <div className="mt-3 flex gap-2">
              {onAction && (
                <button type="button" onClick={onAction} className={cn("min-h-9 rounded-lg bg-warning px-3 text-xs font-semibold text-warning-foreground transition-colors hover:bg-warning/90", FOCUS_RING)}>
                  {actionLabel}
                </button>
              )}
              {onDismiss && (
                <button type="button" onClick={onDismiss} className={cn("min-h-9 rounded-lg border border-border px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
                  Dismiss
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
