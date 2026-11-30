"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Dates blocked on the listing calendar, with the reason. */
export interface CalendarBlockRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onUnblock"> {
  rangeLabel?: string;
  reasonLabel?: string;
  onUnblock?: () => void;
}

export const CalendarBlockRow = React.forwardRef<HTMLDivElement, CalendarBlockRowProps>(
  function CalendarBlockRow(
    {
      className,
      rangeLabel = "Dec 24 to Dec 26",
      reasonLabel = "Family stay",
      onUnblock,
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);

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
          <p className="text-sm font-medium tabular-nums text-foreground">{rangeLabel}</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              open ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {open ? "Open" : "Blocked"}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{reasonLabel}.</p>
        <button
          type="button"
          onClick={() => {
            setOpen(!open);
            if (!open) onUnblock?.();
          }}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
        >
          {open ? "Block again" : "Unblock these dates"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open
            ? "These nights can be booked again."
            : "Guests cannot book these nights."}
        </p>
      </div>
    );
  }
);

export default CalendarBlockRow;
