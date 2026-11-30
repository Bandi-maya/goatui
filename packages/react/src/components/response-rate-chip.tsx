"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** How fast and how often the host replies. */
export interface ResponseRateChipProps
  extends React.HTMLAttributes<HTMLDivElement> {
  rate?: number;
  windowLabel?: string;
}

export const ResponseRateChip = React.forwardRef<HTMLDivElement, ResponseRateChipProps>(
  function ResponseRateChip(
    {
      className,
      rate = 98,
      windowLabel = "within an hour",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);
    const strong = rate >= 90;

    return (
      <div ref={ref} className={cn("inline-block", className)} {...props}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", strong ? "bg-success" : "bg-warning")} />
          {rate}% response rate, replies {windowLabel}
        </button>
        {open && (
          <p role="status" aria-live="polite" className="mt-1.5 max-w-56 text-xs text-muted-foreground">
            {strong
              ? "Above 90%. Guests see this before they book."
              : "Below 90%. Faster replies rank the listing higher."}
          </p>
        )}
      </div>
    );
  }
);

export default ResponseRateChip;
