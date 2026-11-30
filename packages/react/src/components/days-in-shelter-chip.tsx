"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Days since intake, counting up until someone takes them home. */
export interface DaysInShelterChipProps
  extends React.HTMLAttributes<HTMLDivElement> {
  petName?: string;
  days?: number;
}

export const DaysInShelterChip = React.forwardRef<HTMLDivElement, DaysInShelterChipProps>(
  function DaysInShelterChip(
    {
      className,
      petName = "Sample Dog",
      days = 47,
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);
    const tone = days > 60 ? "destructive" : days > 30 ? "warning" : "success";

    return (
      <div ref={ref} className={cn("inline-block", className)} {...props}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              tone === "destructive" && "bg-destructive",
              tone === "warning" && "bg-warning",
              tone === "success" && "bg-success"
            )}
          />
          {petName}, {days} days in shelter
        </button>
        {open && (
          <p role="status" aria-live="polite" className="mt-1.5 max-w-56 text-xs text-muted-foreground">
            {tone === "destructive"
              ? "Over 60 days. Move them to a featured kennel and share their bio."
              : tone === "warning"
                ? "Past a month. Long-stay pets get the featured slot on Fridays."
                : "Under a month. Fresh faces draw the most visitors."}
          </p>
        )}
      </div>
    );
  }
);

export default DaysInShelterChip;
