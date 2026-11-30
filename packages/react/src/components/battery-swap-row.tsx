"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, ClockIcon } from "../lib/icons";

/** Battery swap station: charged packs on the shelf and how long the swap takes. */
export interface BatterySwapRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReserve"> {
  stationName?: string;
  packsReady?: number;
  packsTotal?: number;
  swapMinutes?: number;
  onReserve?: () => void;
}

export const BatterySwapRow = React.forwardRef<HTMLDivElement, BatterySwapRowProps>(
  function BatterySwapRow(
    {
      className,
      stationName = "SampleSwap, HSR 27th Main",
      packsReady = 3,
      packsTotal = 8,
      swapMinutes = 4,
      onReserve,
      ...props
    },
    ref
  ) {
    const [reserved, setReserved] = React.useState(false);
    const low = packsReady <= 1;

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
          <p className="truncate text-sm font-medium text-foreground">{stationName}</p>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs font-medium",
              low ? "bg-warning/10 text-warning" : "bg-success/10 text-success"
            )}
          >
            {packsReady}/{packsTotal} packs charged
          </span>
        </div>
        <div className="mt-2 flex gap-1" aria-hidden="true">
          {Array.from({ length: packsTotal }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-2 flex-1 rounded-full",
                i < packsReady ? "bg-success" : "bg-border"
              )}
            />
          ))}
        </div>
        <p className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground">
          <ClockIcon className="h-3 w-3" /> Swap takes ~{swapMinutes} min, faster than fast
          charging
        </p>
        <div className="mt-3">
          <button
            type="button"
            disabled={reserved || packsReady === 0}
            onClick={() => {
              setReserved(true);
              onReserve?.();
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground disabled:opacity-60"
          >
            {reserved ? (
              <>
                <CheckIcon className="h-3 w-3 text-success" /> Pack held for 15 min
              </>
            ) : (
              "Reserve a pack"
            )}
          </button>
        </div>
      </div>
    );
  }
);

export default BatterySwapRow;
