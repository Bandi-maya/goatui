"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** We cut and plate at the venue. */
export interface CakeCuttingServiceRowProps extends React.HTMLAttributes<HTMLDivElement> {
  perSlice?: string;
  timing?: string;
  note?: string;
}

export const CakeCuttingServiceRow = React.forwardRef<HTMLDivElement, CakeCuttingServiceRowProps>(
  function CakeCuttingServiceRow(
    {
      className,
      perSlice = "50p a slice",
      timing = "forty minutes after the speeches",
      note = "we cut and plate at the venue, so no crumbs on your hands",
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
          <p className="text-sm font-medium text-foreground">Cutting and plating</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            at the venue
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}; {perSlice}.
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
          {booked ? "Cutting booked" : "Book the cutting"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {booked
            ? "Booked: two of us, " + timing + "."
            : "Neat slices, even portions, and the top tier saved aside."}
        </p>
      </div>
    );
  }
);

export default CakeCuttingServiceRow;
