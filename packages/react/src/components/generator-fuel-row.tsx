"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The generator drinks fuel all service; know when it runs dry. */
export interface GeneratorFuelRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRefuel"> {
  fuelPercent?: number;
  hoursLeftLabel?: string;
  onRefuel?: () => void;
}

export const GeneratorFuelRow = React.forwardRef<HTMLDivElement, GeneratorFuelRowProps>(
  function GeneratorFuelRow(
    {
      className,
      fuelPercent = 35,
      hoursLeftLabel = "about 3 hours",
      onRefuel,
      ...props
    },
    ref
  ) {
    const [refueled, setRefueled] = React.useState(false);
    const pct = refueled ? 100 : fuelPercent;
    const low = pct < 40;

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
          <p className="text-sm font-medium text-foreground">Generator fuel</p>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs tabular-nums",
              low && !refueled
                ? "bg-warning/10 text-warning"
                : "bg-success/10 text-success"
            )}
          >
            {refueled ? "Full" : low ? "Low" : "OK"}
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Generator fuel at ${pct} percent`}
          className="mt-2 h-2 overflow-hidden rounded-full bg-muted"
        >
          <div
            className={cn("h-full rounded-full transition-all", low && !refueled ? "bg-warning" : "bg-success")}
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">
          {pct}% left, {refueled ? "a full day of service" : hoursLeftLabel} at this load.
        </p>
        <button
          type="button"
          onClick={() => {
            setRefueled(true);
            onRefuel?.();
          }}
          disabled={refueled}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {refueled ? "Refueled" : "Log a refuel"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {refueled ? "Topped up and logged for the day sheet." : "Refuel before the lunch rush, not during."}
        </p>
      </div>
    );
  }
);

export default GeneratorFuelRow;
