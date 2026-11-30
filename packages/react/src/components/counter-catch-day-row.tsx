"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Which day the boat landed. */
export interface CounterCatchDayRowProps extends React.HTMLAttributes<HTMLDivElement> {
  day?: string;
  boat?: string;
  note?: string;
}

export const CounterCatchDayRow = React.forwardRef<HTMLDivElement, CounterCatchDayRowProps>(
  function CounterCatchDayRow(
    {
      className,
      day = "Thursday",
      boat = "the Girl Annie",
      note = "landed this morning, on the slab by eight",
      ...props
    },
    ref
  ) {
    const [reserved, setReserved] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The catch</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            today's landing
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {boat.charAt(0).toUpperCase() + boat.slice(1)}: {note}.
        </p>
        <button
          type="button"
          aria-pressed={reserved}
          onClick={() => setReserved((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            reserved ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {reserved ? "Fillet reserved" : "Reserve a fillet"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {reserved
            ? "Reserved from " + day + "'s landing; we keep it aside till closing."
            : "Landed " + day + "; when it is gone, it is gone."}
        </p>
      </div>
    );
  }
);

export default CounterCatchDayRow;
