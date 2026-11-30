"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The change that makes or breaks the journey. */
export interface TransferWindowTileProps
  extends React.HTMLAttributes<HTMLDivElement> {
  stationLabel?: string;
  minutes?: number;
  routeLabel?: string;
}

export const TransferWindowTile = React.forwardRef<HTMLDivElement, TransferWindowTileProps>(
  function TransferWindowTile(
    {
      className,
      stationLabel = "Central",
      minutes = 12,
      routeLabel = "Lift to the overground, then bay 4",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);
    const tight = minutes < 10;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Change at {stationLabel}</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
          {minutes} min{" "}
          <span
            className={cn(
              "rounded-full px-2 py-0.5 align-middle text-xs font-medium",
              tight ? "bg-warning/15 text-warning" : "bg-success/15 text-success"
            )}
          >
            {tight ? "Tight" : "Comfortable"}
          </span>
        </p>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
        >
          {open ? "Hide the route" : "Show the route"}
        </button>
        {open && (
          <p role="status" aria-live="polite" className="mt-2 rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
            {routeLabel}.
          </p>
        )}
        <p className="mt-2 text-xs text-muted-foreground">
          {tight ? "Know the route before the doors open." : "Time for a coffee, but not a long one."}
        </p>
      </div>
    );
  }
);

export default TransferWindowTile;
