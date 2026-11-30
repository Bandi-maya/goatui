"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Ice melts on its own clock; run before the drinks go warm. */
export interface IceRunTimerRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReset"> {
  sinceLabel?: string;
  meltByLabel?: string;
  onReset?: () => void;
}

export const IceRunTimerRow = React.forwardRef<HTMLDivElement, IceRunTimerRowProps>(
  function IceRunTimerRow(
    {
      className,
      sinceLabel = "1 h 40 min since the last ice run",
      meltByLabel = "cooler goes warm around 2 PM",
      onReset,
      ...props
    },
    ref
  ) {
    const [reset, setReset] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Ice run</p>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs",
              reset ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
            )}
          >
            {reset ? "Fresh ice" : "Run soon"}
          </span>
        </div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">
          {reset ? "Cooler restocked just now." : `${sinceLabel}; ${meltByLabel}.`}
        </p>
        <button
          type="button"
          onClick={() => {
            setReset(true);
            onReset?.();
          }}
          disabled={reset}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {reset ? "Timer reset" : "Back with ice"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {reset ? "Clock starts again from zero." : "Send whoever is not on the till."}
        </p>
      </div>
    );
  }
);

export default IceRunTimerRow;
