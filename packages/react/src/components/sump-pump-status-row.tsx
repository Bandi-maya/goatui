"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, RefreshIcon } from "../lib/icons";

/** Basement sump pump: cycles today, pit level and a self-test button. */
export interface SumpPumpStatusRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onTest"> {
  cyclesToday?: number;
  pitLevel?: number;
  lastRunLabel?: string;
  onTest?: () => void;
}

export const SumpPumpStatusRow = React.forwardRef<HTMLDivElement, SumpPumpStatusRowProps>(
  function SumpPumpStatusRow(
    {
      className,
      cyclesToday = 14,
      pitLevel = 22,
      lastRunLabel = "last ran 2 h ago",
      onTest,
      ...props
    },
    ref
  ) {
    const [tested, setTested] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Sump pump</p>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
            Ready
          </span>
        </div>
        <div className="mt-2 flex items-center gap-3">
          <div
            role="progressbar"
            aria-valuenow={pitLevel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Pit water level"
            className="h-2 flex-1 overflow-hidden rounded-full bg-border"
          >
            <div className="h-full rounded-full bg-primary" style={{ width: `${pitLevel}%` }} />
          </div>
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
            pit {pitLevel}%
          </span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{cyclesToday} cycles</span> today ·{" "}
          {lastRunLabel}
        </p>
        <button
          type="button"
          disabled={tested}
          onClick={() => {
            setTested(true);
            onTest?.();
          }}
          className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground disabled:opacity-60"
        >
          {tested ? (
            <>
              <CheckIcon className="h-3 w-3 text-success" /> Self-test passed
            </>
          ) : (
            <>
              <RefreshIcon className="h-3 w-3" /> Run self-test
            </>
          )}
        </button>
      </div>
    );
  }
);

export default SumpPumpStatusRow;
