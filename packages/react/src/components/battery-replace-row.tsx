"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A new battery fitted on the spot. */
export interface BatteryReplaceRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  warranty?: string;
  note?: string;
}

export const BatteryReplaceRow = React.forwardRef<HTMLDivElement, BatteryReplaceRowProps>(
  function BatteryReplaceRow(
    {
      className,
      price = "from £95 fitted",
      warranty = "three-year warranty",
      note = "The old one goes for proper recycling; you never see it again.",
      ...props
    },
    ref
  ) {
    const [checked, setChecked] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">New battery</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          When a boost won't cut it, a fresh battery goes in where you're parked, with a {warranty}.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={checked}
          onClick={() => setChecked((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            checked ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {checked ? "Size confirmed" : "Check the van has my size"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {checked
            ? "Yes: yours is on the shelf at the depot, ten minutes away."
            : "The van stock covers nine cars in ten; rarer sizes come from the depot."}
        </p>
      </div>
    );
  }
);

export default BatteryReplaceRow;
