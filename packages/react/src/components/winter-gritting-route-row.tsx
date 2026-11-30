"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Is your street on a gritting route, and when it was last done. */
export interface WinterGrittingRouteRowProps extends React.HTMLAttributes<HTMLDivElement> {
  street?: string;
  onRoute?: boolean;
  routeName?: string;
  lastGritted?: string;
  nextForecast?: string;
}

export const WinterGrittingRouteRow = React.forwardRef<HTMLDivElement, WinterGrittingRouteRowProps>(
  function WinterGrittingRouteRow(
    {
      className,
      street = "Orchard Lane",
      onRoute = true,
      routeName = "Route 4, secondary",
      lastGritted = "tonight at 6:00 PM",
      nextForecast = "Ice expected overnight, gritters out again from 4:00 AM",
      ...props
    },
    ref
  ) {
    const [showMap, setShowMap] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Winter gritting</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              onRoute ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {onRoute ? "On a route" : "Not gritted"}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {street}, {routeName}
        </p>
        <div className="mt-2 flex items-center justify-between rounded-md bg-muted px-2 py-1.5 text-xs">
          <span className="text-muted-foreground">Last gritted</span>
          <span className="tabular-nums text-foreground">{lastGritted}</span>
        </div>
        <button
          type="button"
          aria-expanded={showMap}
          onClick={() => setShowMap((v) => !v)}
          className="mt-3 w-full rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
        >
          {showMap ? "Hide the forecast" : "Tonight's forecast"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {showMap ? nextForecast : "Pavements in the town centre are gritted by hand from 6:00 AM."}
        </p>
      </div>
    );
  }
);

export default WinterGrittingRouteRow;
