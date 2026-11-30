"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The call-out fee, and how it comes off the bill. */
export interface CallOutFeeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  fee?: string;
  includes?: string[];
  waived?: string;
}

export const CallOutFeeRow = React.forwardRef<HTMLDivElement, CallOutFeeRowProps>(
  function CallOutFeeRow(
    {
      className,
      fee = "£60",
      includes = [
        "the journey to you, wherever you've stopped",
        "the first half hour of diagnosis",
        "a written quote before any spanner turns",
      ],
      waived = "comes off the repair bill if you go ahead",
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
          <p className="text-sm font-medium text-foreground">Call-out fee</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {fee}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The call-out is {fee}, and it {waived}.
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
          {open ? "Hide what's included" : "What's included"}
        </button>
        {open && (
          <ul className="mt-2 space-y-1">
            {includes.map((i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                {i}
              </li>
            ))}
          </ul>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open
            ? "No surprises: you approve the quote before chargeable work starts."
            : "Evenings and weekends are the same fee, not a penny more."}
        </p>
      </div>
    );
  }
);

export default CallOutFeeRow;
