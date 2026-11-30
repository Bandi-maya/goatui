"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Your air draft against the bridge on the way out. */
export interface MastHeightBridgeRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAcknowledge"> {
  boatName?: string;
  airDraftLabel?: string;
  bridgeLabel?: string;
  clearanceLabel?: string;
  onAcknowledge?: () => void;
}

export const MastHeightBridgeRow = React.forwardRef<HTMLDivElement, MastHeightBridgeRowProps>(
  function MastHeightBridgeRow(
    {
      className,
      boatName = "Sample Boat",
      airDraftLabel = "14.2 m",
      bridgeLabel = "Sample Narrows bridge, 18 m at high water",
      clearanceLabel = "about 3.8 m to spare",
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
        <p className="text-sm font-medium text-foreground">Will the mast fit?</p>
        <dl className="mt-2 space-y-1 text-xs">
          <div className="flex justify-between gap-2">
            <dt className="text-muted-foreground">{boatName} air draft</dt>
            <dd className="tabular-nums text-foreground">{airDraftLabel}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-muted-foreground">Bridge</dt>
            <dd className="tabular-nums text-foreground">{bridgeLabel}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-muted-foreground">Clearance</dt>
            <dd className="tabular-nums text-success">{clearanceLabel}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => {
            setAcked(true);
            onAcknowledge?.();
          }}
          disabled={acked}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {acked ? "Noted for the passage plan" : "Note it"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {acked
            ? "In the plan, with a reminder to check the tide."
            : "Antennas and wind instruments ride higher than the masthead."}
        </p>
      </div>
    );
  }
);

export default MastHeightBridgeRow;
