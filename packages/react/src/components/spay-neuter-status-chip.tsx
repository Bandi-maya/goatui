"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Surgery status: no pet clears for adoption without it. */
export interface SpayNeuterStatusChipProps
  extends React.HTMLAttributes<HTMLDivElement> {
  petName?: string;
  status?: string;
  detailLabel?: string;
}

export const SpayNeuterStatusChip = React.forwardRef<HTMLDivElement, SpayNeuterStatusChipProps>(
  function SpayNeuterStatusChip(
    {
      className,
      petName = "Sample Dog",
      status = "scheduled",
      detailLabel = "Surgery Thursday at the partner clinic, covered by the adoption fee",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);
    const done = status === "done";

    return (
      <div ref={ref} className={cn("inline-block", className)} {...props}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            done ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
          )}
        >
          {done ? "Spayed/neutered" : "Surgery scheduled"}, {petName}
        </button>
        {open && (
          <p role="status" aria-live="polite" className="mt-1.5 max-w-56 text-xs text-muted-foreground">
            {done ? "Cleared. Nothing medical holds the adoption." : `${detailLabel}.`}
          </p>
        )}
      </div>
    );
  }
);

export default SpayNeuterStatusChip;
