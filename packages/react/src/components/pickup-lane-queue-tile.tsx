"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Live spot in the pickup lane so the kids walk out as you pull up. */
export interface PickupLaneQueueTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onArrive"> {
  carsAhead?: number;
  etaLabel?: string;
  childName?: string;
  onArrive?: () => void;
}

export const PickupLaneQueueTile = React.forwardRef<HTMLDivElement, PickupLaneQueueTileProps>(
  function PickupLaneQueueTile(
    {
      className,
      carsAhead = 3,
      etaLabel = "about 4 min",
      childName = "Sample Child",
      onArrive,
      ...props
    },
    ref
  ) {
    const [arrived, setArrived] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Pickup lane</p>
        <div className="mt-2 flex items-end gap-2">
          <span className="text-3xl font-semibold tabular-nums text-foreground">
            {arrived ? 0 : carsAhead}
          </span>
          <span className="pb-1 text-xs text-muted-foreground">
            {arrived ? "you are at the front" : `cars ahead, ${etaLabel}`}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setArrived(true);
            onArrive?.();
          }}
          disabled={arrived}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {arrived ? "Teacher notified" : "I'm in the lane"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {arrived
            ? `${childName} is walking out to the gate now.`
            : "Tap when you join the lane and we call your kid out on time."}
        </p>
      </div>
    );
  }
);

export default PickupLaneQueueTile;
