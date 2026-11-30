"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Fryer oil goes to the recycler, never the drain: when is the pickup. */
export interface WasteOilDisposalRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onLog"> {
  containerPercent?: number;
  pickupLabel?: string;
  onLog?: () => void;
}

export const WasteOilDisposalRow = React.forwardRef<HTMLDivElement, WasteOilDisposalRowProps>(
  function WasteOilDisposalRow(
    {
      className,
      containerPercent = 70,
      pickupLabel = "recycler comes Friday",
      onLog,
      ...props
    },
    ref
  ) {
    const [logged, setLogged] = React.useState(false);
    const pct = logged ? 0 : containerPercent;
    const nearlyFull = pct >= 70;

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
          <p className="text-sm font-medium text-foreground">Waste oil</p>
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{pct}% full</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Waste oil container ${pct} percent full`}
          className="mt-2 h-2 overflow-hidden rounded-full bg-muted"
        >
          <div
            className={cn("h-full rounded-full transition-all", nearlyFull ? "bg-warning" : "bg-success")}
            style={{ width: `${Math.max(pct, 2)}%` }}
          />
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {logged ? "Emptied into the recycler drum." : `Nearly there; ${pickupLabel}.`}
        </p>
        <button
          type="button"
          onClick={() => {
            setLogged(true);
            onLog?.();
          }}
          disabled={logged}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {logged ? "Pickup logged" : "Log the pickup"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {logged ? "The manifest number goes in the day sheet." : "Never down the drain; the fine is real."}
        </p>
      </div>
    );
  }
);

export default WasteOilDisposalRow;
