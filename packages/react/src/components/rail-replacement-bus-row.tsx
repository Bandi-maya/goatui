"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** No trains this weekend: the bus bridge is slower but it runs. */
export interface RailReplacementBusRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAcknowledge"> {
  lineLabel?: string;
  detailLabel?: string;
  onAcknowledge?: () => void;
}

export const RailReplacementBusRow = React.forwardRef<HTMLDivElement, RailReplacementBusRowProps>(
  function RailReplacementBusRow(
    {
      className,
      lineLabel = "Sample Line",
      detailLabel = "buses from the front of the station, adds about 20 minutes",
      onAcknowledge,
      ...props
    },
    ref
  ) {
    const [acked, setAcked] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{lineLabel} closed this weekend</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              acked ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
            )}
          >
            {acked ? "Noted" : "Plan ahead"}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">Rail replacement: {detailLabel}.</p>
        {!acked && (
          <button
            type="button"
            onClick={() => {
              setAcked(true);
              onAcknowledge?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Got it
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {acked
            ? "Noted. Leave 20 minutes earlier and you are fine."
            : "Tickets are valid on the replacement bus."}
        </p>
      </div>
    );
  }
);

export default RailReplacementBusRow;
