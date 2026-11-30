"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";

/** Bid for the empty seats up front: set your price and see where you stand. */
export interface UpgradeBidRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onBid"> {
  minBid?: number;
  step?: number;
  cabinLabel?: string;
  currency?: string;
  onBid?: (amount: number) => void;
}

export const UpgradeBidRow = React.forwardRef<HTMLDivElement, UpgradeBidRowProps>(
  function UpgradeBidRow(
    {
      className,
      minBid = 4000,
      step = 500,
      cabinLabel = "business class",
      currency = "Rs",
      onBid,
      ...props
    },
    ref
  ) {
    const [bid, setBid] = React.useState(minBid);
    const [placed, setPlaced] = React.useState<number | null>(null);
    const strength =
      bid < minBid + step * 2 ? "Weak bid" : bid < minBid + step * 5 ? "Fair bid" : "Strong bid";
    const strengthTone =
      bid < minBid + step * 2
        ? "bg-warning/10 text-warning"
        : bid < minBid + step * 5
          ? "bg-primary/10 text-primary"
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
          <p className="text-sm font-medium text-foreground">Bid for {cabinLabel}</p>
          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", strengthTone)}>
            {strength}
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            aria-label="Lower bid"
            disabled={bid <= minBid}
            onClick={() => setBid(Math.max(minBid, bid - step))}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground disabled:opacity-50"
          >
            <MinusIcon className="h-3 w-3" />
          </button>
          <span className="flex-1 text-center text-lg font-semibold tabular-nums text-foreground">
            {currency} {bid.toLocaleString("en-IN")}
          </span>
          <button
            type="button"
            aria-label="Raise bid"
            onClick={() => setBid(bid + step)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground"
          >
            <PlusIcon className="h-3 w-3" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            setPlaced(bid);
            onBid?.(bid);
          }}
          className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
        >
          Place bid
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {placed !== null
            ? `Bid of ${currency} ${placed.toLocaleString("en-IN")} in. You hear 4 h before departure.`
            : `Minimum ${currency} ${minBid.toLocaleString("en-IN")}. Charged only if you clear.`}
        </p>
      </div>
    );
  }
);

export default UpgradeBidRow;
