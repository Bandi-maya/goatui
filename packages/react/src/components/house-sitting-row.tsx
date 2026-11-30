"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Your sitter stays over, in your home. */
export interface HouseSittingRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  includes?: string;
  note?: string;
}

export const HouseSittingRow = React.forwardRef<HTMLDivElement, HouseSittingRowProps>(
  function HouseSittingRow(
    {
      className,
      price = "£42 a night",
      includes = "the evening and morning routine, plants watered and post brought in",
      note = "Your pet keeps their own bed, their own sofa spot and their own schedule.",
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
          <p className="text-sm font-medium text-foreground">House sitting</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Going away? Your sitter stays over, including {includes}.</p>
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
          {sent ? "Dates sent" : "Check my dates"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {sent
            ? "Sent. Bea will confirm within the day, or suggest a backup she trusts."
            : "School holidays book up first, so dates are worth checking early."}
        </p>
      </div>
    );
  }
);

export default HouseSittingRow;
