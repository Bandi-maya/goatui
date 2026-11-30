"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The once-over before the MOT, at your home. */
export interface PreMotCheckRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  checks?: string[];
}

export const PreMotCheckRow = React.forwardRef<HTMLDivElement, PreMotCheckRowProps>(
  function PreMotCheckRow(
    {
      className,
      price = "£45",
      checks = ["lights and indicators", "tyre tread and pressures", "wipers and washers", "brake feel on a short drive"],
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
          <p className="text-sm font-medium text-foreground">Pre-MOT check</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The common fails, caught at your door a week before the test instead of on the day.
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
          {open ? "Hide the list" : "What we check"}
        </button>
        {open && (
          <ul className="mt-2 space-y-1">
            {checks.map((c) => (
              <li key={c} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open
            ? "Anything small gets fixed there and then, with the price agreed first."
            : "Takes about half an hour, driveway or office car park."}
        </p>
      </div>
    );
  }
);

export default PreMotCheckRow;
