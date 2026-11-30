"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The tasting box: try the shortlist before committing. */
export interface CakeTastingBoxRowProps extends React.HTMLAttributes<HTMLDivElement> {
  day?: string;
  price?: string;
  note?: string;
}

export const CakeTastingBoxRow = React.forwardRef<HTMLDivElement, CakeTastingBoxRowProps>(
  function CakeTastingBoxRow(
    {
      className,
      day = "Friday",
      price = "18 pounds",
      note = "six slices of the shortlist, boxed and ready from ten",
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
          <p className="text-sm font-medium text-foreground">The tasting box</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            credited
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}; the {price} comes off the final order.
        </p>
        <button
          type="button"
          aria-pressed={booked}
          onClick={() => setBooked((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            booked ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {booked ? "Box booked for " + day : "Book the " + day + " box"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {booked
            ? "See you " + day + ". Bring opinions; we will bring forks."
            : "Try before the big decision; the box feeds the whole committee."}
        </p>
      </div>
    );
  }
);

export default CakeTastingBoxRow;
