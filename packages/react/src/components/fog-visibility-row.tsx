"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon, EyeIcon } from "../lib/icons";

/** How far you can see right now, and when the fog lifts. */
export interface FogVisibilityRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAlert"> {
  visibilityM?: number;
  advisoryLabel?: string;
  onAlert?: (on: boolean) => void;
}

export const FogVisibilityRow = React.forwardRef<HTMLDivElement, FogVisibilityRowProps>(
  function FogVisibilityRow(
    {
      className,
      visibilityM = 400,
      advisoryLabel = "Dense fog until 9 AM",
      onAlert,
      ...props
    },
    ref
  ) {
    const [alert, setAlert] = React.useState(false);
    const driveLabel =
      visibilityM < 200 ? "Crawl, fog lamps on" : visibilityM < 500 ? "Drive slow" : "Fine to drive";
    const driveTone =
      visibilityM < 200
        ? "bg-destructive/10 text-destructive"
        : visibilityM < 500
          ? "bg-warning/10 text-warning"
          : "bg-success/10 text-success";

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
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Visibility</p>
          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", driveTone)}>
            {driveLabel}
          </span>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-lg font-semibold tabular-nums text-foreground">
          <EyeIcon className="h-4 w-4 text-muted-foreground" /> {visibilityM} m
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">{advisoryLabel}</p>
        <button
          type="button"
          aria-pressed={alert}
          onClick={() => {
            setAlert(!alert);
            onAlert?.(!alert);
          }}
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
            alert
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-transparent text-foreground"
          )}
        >
          <BellIcon className="h-3 w-3" /> {alert ? "Fog alert on" : "Fog alert"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {alert ? "You will hear when visibility clears past 1 km." : "No alert set."}
        </p>
      </div>
    );
  }
);

export default FogVisibilityRow;
