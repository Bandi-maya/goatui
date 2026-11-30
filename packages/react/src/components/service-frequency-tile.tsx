"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How long you wait if you just miss one. */
export interface ServiceFrequencyTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  lineLabel?: string;
  peakMinutes?: number;
  offPeakMinutes?: number;
  onChange?: (peak: boolean) => void;
}

export const ServiceFrequencyTile = React.forwardRef<HTMLDivElement, ServiceFrequencyTileProps>(
  function ServiceFrequencyTile(
    {
      className,
      lineLabel = "Sample Line",
      peakMinutes = 4,
      offPeakMinutes = 8,
      onChange,
      ...props
    },
    ref
  ) {
    const [peak, setPeak] = React.useState(true);
    const minutes = peak ? peakMinutes : offPeakMinutes;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">{lineLabel} frequency</p>
        <p role="status" aria-live="polite" className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
          every {minutes} min
        </p>
        <div className="mt-3 flex gap-1.5">
          <button
            type="button"
            aria-pressed={peak}
            onClick={() => {
              setPeak(true);
              onChange?.(true);
            }}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
              peak ? "bg-primary text-primary-foreground" : "border border-border bg-transparent text-foreground hover:bg-muted"
            )}
          >
            Peak
          </button>
          <button
            type="button"
            aria-pressed={!peak}
            onClick={() => {
              setPeak(false);
              onChange?.(false);
            }}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
              !peak ? "bg-primary text-primary-foreground" : "border border-border bg-transparent text-foreground hover:bg-muted"
            )}
          >
            Off-peak
          </button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {peak ? "Never worth running for." : "Check the board before you leave."}
        </p>
      </div>
    );
  }
);

export default ServiceFrequencyTile;
