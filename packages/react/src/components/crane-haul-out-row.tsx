"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Spring lift-out with the yard crane: slot, strap plan, what to pull. */
export interface CraneHaulOutRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onConfirm"> {
  boatName?: string;
  slotLabel?: string;
  yardLabel?: string;
  onConfirm?: () => void;
}

export const CraneHaulOutRow = React.forwardRef<HTMLDivElement, CraneHaulOutRowProps>(
  function CraneHaulOutRow(
    {
      className,
      boatName = "Sample Boat",
      slotLabel = "April 14, 9:00 AM lift",
      yardLabel = "Sample Boatyard, crane dock 2",
      onConfirm,
      ...props
    },
    ref
  ) {
    const [confirmed, setConfirmed] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Haul-out booked</p>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">
          {boatName}, {slotLabel}, {yardLabel}.
        </p>
        <ul className="mt-2 space-y-1">
          {["Empty the water tanks", "Mark the strap points", "Remove the wind instruments"].map((s) => (
            <li key={s} className="flex items-start gap-2 text-xs text-muted-foreground">
              <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
              {s}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            setConfirmed(true);
            onConfirm?.();
          }}
          disabled={confirmed}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {confirmed ? "Confirmed with the yard" : "Confirm the lift"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {confirmed
            ? "The yard expects you at the dock 20 minutes early."
            : "Miss the slot and spring slots are gone."}
        </p>
      </div>
    );
  }
);

export default CraneHaulOutRow;
