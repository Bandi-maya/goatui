"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A flat battery, boosted where you sit. */
export interface JumpStartRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  arrival?: string;
  note?: string;
}

export const JumpStartRow = React.forwardRef<HTMLDivElement, JumpStartRowProps>(
  function JumpStartRow(
    {
      className,
      price = "£40",
      arrival = "with you in about 40 minutes",
      note = "If the battery is past boosting, a new one can be fitted on the spot.",
      ...props
    },
    ref
  ) {
    const [booked, setBooked] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Jump start</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Flat battery? The van carries a pro booster pack, {arrival}.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={booked}
          onClick={() => setBooked((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            booked ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {booked ? "Boost booked" : "Book a jump start"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {booked
            ? "Booked. Dan will text when he's ten minutes away."
            : "Most boosts take ten minutes once the van is with you."}
        </p>
      </div>
    );
  }
);

export default JumpStartRow;
