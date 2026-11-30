"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Consumable part life (air filter etc.) with order-replacement action. */
export interface MaintenanceFilterRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onOrder"> {
  part?: string;
  device?: string;
  lifePct?: number;
  onOrder?: () => void;
}

export const MaintenanceFilterRow = React.forwardRef<HTMLDivElement, MaintenanceFilterRowProps>(
  function MaintenanceFilterRow(
    {
      className,
      part = "HEPA filter",
      device = "Bedroom purifier",
      lifePct = 22,
      onOrder,
      ...props
    },
    ref
  ) {
    const [ordered, setOrdered] = React.useState(false);
    const low = lifePct <= 25;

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
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{part}</p>
            <p className="text-xs text-muted-foreground">{device}</p>
          </div>
          <span className={cn("text-sm font-semibold tabular-nums", low ? "text-warning" : "text-foreground")}>
            {lifePct}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={lifePct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${part} life remaining`}
          className="mt-2 h-1.5 rounded-full bg-border"
        >
          <div
            className={cn("h-full rounded-full", low ? "bg-warning" : "bg-success")}
            style={{ width: `${lifePct}%` }}
          />
        </div>
        <div className="mt-2.5 flex items-center justify-between">
          <span className="text-[11px] text-muted-foreground">
            {low ? "Replace soon for clean air" : "Life remaining"}
          </span>
          {low &&
            (ordered ? (
              <span role="status" className="text-[11px] font-medium text-success">Replacement ordered</span>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setOrdered(true);
                  onOrder?.();
                }}
                className="rounded-full border border-primary bg-transparent px-2.5 py-1 text-[11px] font-medium text-primary"
              >
                Order Rs 899
              </button>
            ))}
        </div>
      </div>
    );
  }
);

export default MaintenanceFilterRow;
