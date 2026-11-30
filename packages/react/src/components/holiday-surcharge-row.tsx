"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Busy holiday dates and what they cost. */
export interface HolidaySurchargeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  rate?: string;
  dates?: string[];
  example?: string;
}

export const HolidaySurchargeRow = React.forwardRef<HTMLDivElement, HolidaySurchargeRowProps>(
  function HolidaySurchargeRow(
    {
      className,
      rate = "+50%",
      dates = ["Christmas Day", "Boxing Day", "New Year's Day", "Easter Monday"],
      example = "An £18 walk is £27 on those days",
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
          <p className="text-sm font-medium text-foreground">Holiday days</p>
          <span className="rounded-full bg-warning/10 px-2 py-0.5 text-xs font-medium tabular-nums text-warning">
            {rate} on listed days
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Bank holidays are our busiest days, so they carry a small surcharge. {example}.
        </p>
        <button
          type="button"
          aria-pressed={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            open ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {open ? "Hide the dates" : "Show the dates"}
        </button>
        {open && (
          <ul className="mt-2 space-y-1">
            {dates.map((d) => (
              <li key={d} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-warning" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open
            ? "Every other day of the year is normal price, weekends included."
            : "The surcharge is always shown before you book, never after."}
        </p>
      </div>
    );
  }
);

export default HolidaySurchargeRow;
