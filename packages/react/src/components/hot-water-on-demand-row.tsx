"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon } from "../lib/icons";

/** Recirculation pump: hot water at the tap in about ninety seconds, on demand. */
export interface HotWaterOnDemandRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  tapLabel?: string;
  waitLabel?: string;
  onToggle?: (running: boolean) => void;
}

export const HotWaterOnDemandRow = React.forwardRef<HTMLDivElement, HotWaterOnDemandRowProps>(
  function HotWaterOnDemandRow(
    {
      className,
      tapLabel = "Master bathroom tap",
      waitLabel = "about 90 seconds",
      onToggle,
      ...props
    },
    ref
  ) {
    const [running, setRunning] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          running ? "border-primary/50" : "border-border",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
              running ? "bg-primary/10 text-primary" : "bg-border text-muted-foreground"
            )}
          >
            <ClockIcon className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">{tapLabel}</p>
            <p role="status" className="mt-0.5 text-xs text-muted-foreground">
              {running
                ? `Pump running, hot in ${waitLabel}`
                : `Skip the cold wait: hot water in ${waitLabel}`}
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-pressed={running}
          onClick={() => {
            const next = !running;
            setRunning(next);
            onToggle?.(next);
          }}
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
            running
              ? "border border-border bg-transparent text-foreground"
              : "bg-primary text-primary-foreground"
          )}
        >
          {running ? "Stop the pump" : "Get hot water now"}
        </button>
      </div>
    );
  }
);

export default HotWaterOnDemandRow;
