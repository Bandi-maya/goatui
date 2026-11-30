"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OfferFromBuyerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onResolve"> {
  buyer?: string;
  listingLabel?: string;
  asking?: number;
  offer?: number;
  currency?: string;
  onResolve?: (action: "accept" | "counter" | "decline") => void;
}

function format(amount: number, currency: string) {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const OfferFromBuyerRow = React.forwardRef<HTMLDivElement, OfferFromBuyerRowProps>(
  (
    {
      className,
      buyer = "Nikhil R.",
      listingLabel = "Hand-block printed cushion cover",
      asking = 1249,
      offer = 1050,
      currency = "Rs ",
      onResolve,
      ...props
    },
    ref
  ) => {
    const [resolved, setResolved] = React.useState<string | null>(null);
    const diff = asking - offer;
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="block text-sm font-medium text-foreground">
          {buyer} offered <span className="tabular-nums">{format(offer, currency)}</span>
        </span>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {listingLabel} - asking <span className="tabular-nums">{format(asking, currency)}</span>
          {diff > 0 ? (
            <>
              {" "}(<span className="tabular-nums">{format(diff, currency)}</span> below)
            </>
          ) : null}
        </p>
        {resolved ? (
          <p role="status" className="mt-2 border-t border-dashed border-border pt-2 text-[11px] text-muted-foreground">
            {resolved === "accept"
              ? `Accepted - a checkout link for ${format(offer, currency)} went to ${buyer}.`
              : resolved === "counter"
                ? "Counter-offer composer opened."
                : "Declined politely."}
          </p>
        ) : (
          <div className="mt-2 flex gap-1.5 border-t border-dashed border-border pt-2">
            <button
              type="button"
              onClick={() => {
                setResolved("accept");
                onResolve?.("accept");
              }}
              className="rounded-md bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => {
                setResolved("counter");
                onResolve?.("counter");
              }}
              className="rounded-md border border-border px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
            >
              Counter
            </button>
            <button
              type="button"
              onClick={() => {
                setResolved("decline");
                onResolve?.("decline");
              }}
              className="rounded-md border border-border px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
            >
              Decline
            </button>
          </div>
        )}
      </div>
    );
  }
);
OfferFromBuyerRow.displayName = "OfferFromBuyerRow";

export { OfferFromBuyerRow };
