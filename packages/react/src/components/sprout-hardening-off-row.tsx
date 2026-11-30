"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Hardening off: a little longer outside each day. */
export interface SproutHardeningOffRowProps extends React.HTMLAttributes<HTMLDivElement> {
  days?: number;
}

export const SproutHardeningOffRow = React.forwardRef<HTMLDivElement, SproutHardeningOffRowProps>(
  function SproutHardeningOffRow({ className, days = 7, ...props }, ref) {
    const [started, setStarted] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Hardening off</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {days} days of it
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Out for an hour the first day, a little longer each day, in before night.
        </p>
        <button
          type="button"
          aria-pressed={started}
          onClick={() => setStarted((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            started ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {started ? "Under way" : "Start hardening"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {started
            ? "Day one done; the cold frame lid comes up a notch each morning."
            : "Skip it and the first windy day does the damage."}
        </p>
      </div>
    );
  }
);

export default SproutHardeningOffRow;
