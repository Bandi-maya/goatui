"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Today's tides and the friendliest window to leave the berth. */
export interface TideWindowTileProps
  extends React.HTMLAttributes<HTMLDivElement> {
  highLabel?: string;
  lowLabel?: string;
  bestLabel?: string;
}

export const TideWindowTile = React.forwardRef<HTMLDivElement, TideWindowTileProps>(
  function TideWindowTile(
    {
      className,
      highLabel = "High 9:42 AM",
      lowLabel = "Low 3:55 PM",
      bestLabel = "Leave between 8 and 10 AM for a full channel",
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Tides today</p>
        <div className="mt-2 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-md bg-muted px-2 py-1.5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">High</p>
            <p className="text-sm font-semibold tabular-nums text-foreground">{highLabel.replace("High ", "")}</p>
          </div>
          <div className="rounded-md bg-muted px-2 py-1.5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Low</p>
            <p className="text-sm font-semibold tabular-nums text-foreground">{lowLabel.replace("Low ", "")}</p>
          </div>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {bestLabel}.
        </p>
      </div>
    );
  }
);

export default TideWindowTile;
