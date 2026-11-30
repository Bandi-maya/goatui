"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Landing in the inbox is the whole game. */
export interface DeliverabilityHealthChipProps
  extends React.HTMLAttributes<HTMLDivElement> {
  bouncePct?: number;
  spamPct?: number;
}

export const DeliverabilityHealthChip = React.forwardRef<HTMLDivElement, DeliverabilityHealthChipProps>(
  function DeliverabilityHealthChip(
    {
      className,
      bouncePct = 0.4,
      spamPct = 0.02,
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);
    const healthy = bouncePct < 2 && spamPct < 0.1;

    return (
      <div ref={ref} className={cn("inline-block", className)} {...props}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", healthy ? "bg-success" : "bg-destructive")} />
          Deliverability {healthy ? "healthy" : "at risk"}
        </button>
        {open && (
          <p role="status" aria-live="polite" className="mt-1.5 max-w-56 text-xs tabular-nums text-muted-foreground">
            Bounces {bouncePct}%, spam {spamPct}%.{" "}
            {healthy ? "Both well under the line." : "Over the line. Clean the list before the next send."}
          </p>
        )}
      </div>
    );
  }
);

export default DeliverabilityHealthChip;
