"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Dry-aged on the bone in the cold room. */
export interface CounterDryAgeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  days?: number;
  readyDay?: string;
  note?: string;
}

export const CounterDryAgeRow = React.forwardRef<HTMLDivElement, CounterDryAgeRowProps>(
  function CounterDryAgeRow(
    {
      className,
      days = 28,
      readyDay = "Friday",
      note = "hung on the bone in the cold room, trimmed to order",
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
          <p className="text-sm font-medium text-foreground">Dry-aged</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {days} days
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}.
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
          {reserved ? "Rib reserved" : "Reserve a rib"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {reserved
            ? "Reserved from " + readyDay + "'s cut; the first rib is yours."
            : "The next ribs come off the bone " + readyDay + "; they never see the weekend out."}
        </p>
      </div>
    );
  }
);

export default CounterDryAgeRow;
