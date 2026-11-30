"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Water-leak emergency alert with shutoff action. */
export interface LeakSensorAlertCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onShutoff"> {
  location?: string;
  detectedLabel?: string;
  onShutoff?: () => void;
  onDismiss?: () => void;
}

export const LeakSensorAlertCard = React.forwardRef<HTMLDivElement, LeakSensorAlertCardProps>(
  function LeakSensorAlertCard(
    {
      className,
      location = "under the kitchen sink",
      detectedLabel = "2 min ago",
      onShutoff,
      onDismiss,
      ...props
    },
    ref
  ) {
    const [closed, setClosed] = React.useState(false);

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          "rounded-md border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          closed ? "border-border" : "border-destructive",
          className
        )}
        {...props}
      >
        {closed ? (
          <p className="text-sm text-foreground">
            Main water valve closed. A plumber visit is suggested; the sensor keeps monitoring.
          </p>
        ) : (
          <>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-destructive/10" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-destructive">
                  <path d="M12 2.7s6.5 7 6.5 11.3a6.5 6.5 0 0 1-13 0C5.5 9.7 12 2.7 12 2.7z" />
                </svg>
              </span>
              <div>
                <h4 className="font-serif text-lg text-foreground">Water leak detected</h4>
                <p className="text-xs text-muted-foreground">
                  {location} · {detectedLabel}
                </p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setClosed(true);
                  onShutoff?.();
                }}
                className="flex-1 rounded-md border border-destructive bg-destructive px-3 py-2 text-xs font-medium text-destructive-foreground"
              >
                Close main valve
              </button>
              <button
                type="button"
                onClick={onDismiss}
                className="rounded-md border border-border bg-transparent px-3 py-2 text-xs font-medium text-foreground"
              >
                It is a spill
              </button>
            </div>
          </>
        )}
      </div>
    );
  }
);

export default LeakSensorAlertCard;
