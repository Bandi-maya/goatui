"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Can the bike come? Depends on the hour. */
export interface BikeCarriageCheckRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  lineLabel?: string;
  onChange?: (peak: boolean) => void;
}

export const BikeCarriageCheckRow = React.forwardRef<HTMLDivElement, BikeCarriageCheckRowProps>(
  function BikeCarriageCheckRow(
    {
      className,
      lineLabel = "Sample Line",
      onChange,
      ...props
    },
    ref
  ) {
    const [peak, setPeak] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Bikes on the {lineLabel}</p>
        <label className="mt-2 flex items-center gap-2 text-xs text-foreground">
          <input
            type="checkbox"
            checked={peak}
            onChange={(e) => {
              setPeak(e.target.checked);
              onChange?.(e.target.checked);
            }}
            className="h-4 w-4 rounded border-border accent-[var(--primary)]"
          />
          Travelling at peak times
        </label>
        <p
          role="status"
          aria-live="polite"
          className={cn(
            "mt-2 rounded-md px-2 py-1.5 text-xs",
            peak ? "bg-destructive/15 text-destructive" : "bg-success/15 text-success"
          )}
        >
          {peak
            ? "Peak: bikes wait. Next bike-friendly service is the 19:12."
            : "Off-peak: bikes go free, any carriage, no booking."}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Folding bikes travel any time if they fold.
        </p>
      </div>
    );
  }
);

export default BikeCarriageCheckRow;
