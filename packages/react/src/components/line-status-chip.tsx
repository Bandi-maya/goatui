"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** One line, one glance: good service, delays, or suspended. */
export interface LineStatusChipProps
  extends React.HTMLAttributes<HTMLDivElement> {
  lineName?: string;
  status?: string;
  detailLabel?: string;
}

export const LineStatusChip = React.forwardRef<HTMLDivElement, LineStatusChipProps>(
  function LineStatusChip(
    {
      className,
      lineName = "Bakerloo",
      status = "minor delays",
      detailLabel = "Minor delays between Sample Road and Sample Street while a train is taken out of service",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);
    const tone =
      status === "good service" ? "success" : status === "suspended" ? "destructive" : "warning";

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
              tone === "success" && "bg-success",
              tone === "warning" && "bg-warning",
              tone === "destructive" && "bg-destructive"
            )}
          />
          {lineName}: {status}
        </button>
        {open && (
          <p role="status" aria-live="polite" className="mt-1.5 max-w-56 text-xs text-muted-foreground">
            {tone === "success" ? "Nothing to report. Trains are running to time." : `${detailLabel}.`}
          </p>
        )}
      </div>
    );
  }
);

export default LineStatusChip;
