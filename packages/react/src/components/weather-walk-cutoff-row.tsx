"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Too hot or too cold: the walk shortens or cancels itself. */
export interface WeatherWalkCutoffRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  heatLabel?: string;
  coldLabel?: string;
  onChange?: (enabled: boolean) => void;
}

export const WeatherWalkCutoffRow = React.forwardRef<HTMLDivElement, WeatherWalkCutoffRowProps>(
  function WeatherWalkCutoffRow(
    {
      className,
      heatLabel = "above 32 C",
      coldLabel = "below -5 C",
      onChange,
      ...props
    },
    ref
  ) {
    const [enabled, setEnabled] = React.useState(true);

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
          <p className="text-sm font-medium text-foreground">Weather cutoffs</p>
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label="Weather cutoffs"
            onClick={() => {
              setEnabled(!enabled);
              onChange?.(!enabled);
            }}
            className={cn(
              "relative h-5 w-9 rounded-full transition-colors",
              enabled ? "bg-primary" : "bg-muted"
            )}
          >
            <span
              className={cn(
                "absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-primary-foreground transition-transform",
                enabled && "translate-x-4"
              )}
            />
          </button>
        </div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">
          Shorten {heatLabel}, cancel {coldLabel}.
        </p>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {enabled
            ? "On. The walker adjusts the walk and you are not charged for cut days."
            : "Off. Walks go ahead in any weather."}
        </p>
      </div>
    );
  }
);

export default WeatherWalkCutoffRow;
