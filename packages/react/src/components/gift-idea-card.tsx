"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** A gift idea for someone, with a price and a claim so two people never buy the same thing. */
export interface GiftIdeaCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClaim"> {
  idea?: string;
  forName?: string;
  priceLabel?: string;
  claimedBy?: string | null;
  onClaim?: (claimed: boolean) => void;
}

export const GiftIdeaCard = React.forwardRef<HTMLDivElement, GiftIdeaCardProps>(
  function GiftIdeaCard(
    {
      className,
      idea = "Handbound sketchbook, A5",
      forName = "Divya",
      priceLabel = "Rs 850",
      claimedBy = null,
      onClaim,
      ...props
    },
    ref
  ) {
    const [claim, setClaim] = React.useState(claimedBy);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{idea}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              for <span className="font-medium text-foreground">{forName}</span>
            </p>
          </div>
          <p className="shrink-0 text-sm font-medium text-foreground tabular-nums">{priceLabel}</p>
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-dashed border-border pt-2">
          {claim ? (
            <p className="inline-flex items-center gap-1 text-xs text-success">
              <CheckIcon className="h-3 w-3" />
              {claim === "you" ? "You are getting this" : `Claimed by ${claim}`}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">Nobody has claimed this yet</p>
          )}
          <button
            type="button"
            aria-pressed={claim === "you"}
            onClick={() => {
              const next = claim === "you" ? null : "you";
              setClaim(next);
              onClaim?.(next !== null);
            }}
            className={cn(
              "ml-auto rounded-full border px-2.5 py-1 text-xs transition-colors",
              claim === "you"
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-transparent text-muted-foreground hover:border-primary/50"
            )}
          >
            {claim === "you" ? "Release claim" : "I will get it"}
          </button>
        </div>
      </div>
    );
  }
);

export default GiftIdeaCard;
