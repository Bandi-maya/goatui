"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, XIcon } from "../lib/icons";

/** A suite opened up: take the upgrade or keep your room. */
export interface RoomUpgradeOfferRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAnswer"> {
  fromRoom?: string;
  toRoom?: string;
  priceDeltaLabel?: string;
  onAnswer?: (accepted: boolean) => void;
}

export const RoomUpgradeOfferRow = React.forwardRef<HTMLDivElement, RoomUpgradeOfferRowProps>(
  function RoomUpgradeOfferRow(
    {
      className,
      fromRoom = "Deluxe queen",
      toRoom = "Corner suite",
      priceDeltaLabel = "Rs 1,800/night",
      onAnswer,
      ...props
    },
    ref
  ) {
    const [answer, setAnswer] = React.useState<"accepted" | "declined" | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          answer === "accepted" ? "border-success/50" : "border-primary/50",
          className
        )}
        {...props}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Upgrade offer</p>
        <p className="mt-1 text-sm font-medium text-foreground">
          {fromRoom} &rarr; {toRoom} for{" "}
          <span className="text-primary">{priceDeltaLabel}</span>
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Same floor, ready now. Your bags move for you.
        </p>
        {answer === null ? (
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setAnswer("accepted");
                onAnswer?.(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
            >
              <CheckIcon className="h-3 w-3" /> Take the suite
            </button>
            <button
              type="button"
              onClick={() => {
                setAnswer("declined");
                onAnswer?.(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground"
            >
              <XIcon className="h-3 w-3" /> Keep my room
            </button>
          </div>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            {answer === "accepted"
              ? `Suite yours. New keys at the desk, ${priceDeltaLabel} added to the folio.`
              : "No change, your room stays as booked."}
          </p>
        )}
      </div>
    );
  }
);

export default RoomUpgradeOfferRow;
