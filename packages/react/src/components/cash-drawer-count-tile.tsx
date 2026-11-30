"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Count the drawer at close: what is in it vs what should be. */
export interface CashDrawerCountTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCount"> {
  expectedLabel?: string;
  countedLabel?: string;
  onCount?: (varianceLabel: string) => void;
}

export const CashDrawerCountTile = React.forwardRef<HTMLDivElement, CashDrawerCountTileProps>(
  function CashDrawerCountTile(
    {
      className,
      expectedLabel = "Rs 4,250",
      countedLabel = "Rs 4,230",
      onCount,
      ...props
    },
    ref
  ) {
    const [counted, setCounted] = React.useState(false);
    const variance = "-Rs 20";

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Drawer count</p>
        <div className="mt-2 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-md bg-muted px-2 py-1.5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Expected</p>
            <p className="text-sm font-semibold tabular-nums text-foreground">{expectedLabel}</p>
          </div>
          <div className="rounded-md bg-muted px-2 py-1.5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Counted</p>
            <p className="text-sm font-semibold tabular-nums text-foreground">
              {counted ? countedLabel : "Not yet"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setCounted(true);
            onCount?.(variance);
          }}
          disabled={counted}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {counted ? "Count logged" : "Log the count"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {counted
            ? `${variance} vs expected, within the Rs 50 shrug zone.`
            : "Count once, at close, after the last sale."}
        </p>
      </div>
    );
  }
);

export default CashDrawerCountTile;
