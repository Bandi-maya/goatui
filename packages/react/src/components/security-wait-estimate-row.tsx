"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How long security takes right now, and whether fast track is worth it. */
export interface SecurityWaitEstimateRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onFastTrack"> {
  waitMinutes?: number;
  fastTrackPriceLabel?: string;
  onFastTrack?: (on: boolean) => void;
}

export const SecurityWaitEstimateRow = React.forwardRef<HTMLDivElement, SecurityWaitEstimateRowProps>(
  function SecurityWaitEstimateRow(
    {
      className,
      waitMinutes = 25,
      fastTrackPriceLabel = "Rs 500",
      onFastTrack,
      ...props
    },
    ref
  ) {
    const [fastTrack, setFastTrack] = React.useState(false);
    const pace =
      waitMinutes <= 10 ? "Breezy" : waitMinutes <= 25 ? "Steady" : "Packed";
    const paceTone =
      waitMinutes <= 10
        ? "bg-success/10 text-success"
        : waitMinutes <= 25
          ? "bg-warning/10 text-warning"
          : "bg-destructive/10 text-destructive";

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Security right now</p>
          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", paceTone)}>
            {pace}
          </span>
        </div>
        <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">
          about {waitMinutes} min
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {fastTrack
            ? "Fast track lane: about 5 min."
            : `Fast track cuts it to about 5 min, ${fastTrackPriceLabel}.`}
        </p>
        <button
          type="button"
          aria-pressed={fastTrack}
          onClick={() => {
            setFastTrack(!fastTrack);
            onFastTrack?.(!fastTrack);
          }}
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
            fastTrack
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-transparent text-foreground"
          )}
        >
          {fastTrack ? "Fast track added" : `Add fast track, ${fastTrackPriceLabel}`}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {fastTrack ? "Show the fast track pass at lane 1." : "Regular lanes it is."}
        </p>
      </div>
    );
  }
);

export default SecurityWaitEstimateRow;
