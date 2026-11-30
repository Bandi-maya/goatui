"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Keys locked in: non-destructive entry. */
export interface LockoutRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  arrival?: string;
  note?: string;
}

export const LockoutRow = React.forwardRef<HTMLDivElement, LockoutRowProps>(
  function LockoutRow(
    {
      className,
      price = "£55",
      arrival = "usually with you within the hour",
      note = "No drilled locks, no broken windows: entry tools only, and your keys handed back with a smile.",
      ...props
    },
    ref
  ) {
    const [sent, setSent] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Locked out</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Keys on the seat, doors locked? Dan's entry kit is {arrival}.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={sent}
          onClick={() => setSent((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            sent ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {sent ? "Help on the way" : "Send someone out"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {sent
            ? "Sent. Stay by the car if you can; Dan will call when he pulls up."
            : "Most cars open in minutes once the kit is out."}
        </p>
      </div>
    );
  }
);

export default LockoutRow;
