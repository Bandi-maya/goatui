"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WinbackOfferCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  discountLabel?: string;
  durationLabel?: string;
  priceLine?: string;
  note?: string;
  onSelect?: (accepted: boolean) => void;
}

const WinbackOfferCard = React.forwardRef<HTMLDivElement, WinbackOfferCardProps>(
  (
    {
      className,
      discountLabel = "30% off",
      durationLabel = "for 3 months",
      priceLine = "Rs 699/mo instead of Rs 999/mo",
      note = "Applied instantly. Regular pricing returns after the offer; cancel any time.",
      onSelect,
      ...props
    },
    ref
  ) => {
    const [answered, setAnswered] = React.useState<"accepted" | "declined" | null>(null);
    const choose = (a: "accepted" | "declined") => {
      setAnswered(a);
      onSelect?.(a === "accepted");
    };
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border bg-card p-3 sm:p-5 text-center",
          answered === "accepted" ? "border-success/50" : "border-primary/40",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
          A thank-you for staying
        </span>
        <p className="mt-2 font-serif text-2xl text-foreground">
          {discountLabel} <span className="text-base text-muted-foreground">{durationLabel}</span>
        </p>
        <p className="mt-1 text-sm tabular-nums text-muted-foreground">{priceLine}</p>
        <p className="mx-auto mt-2 max-w-xs text-[11px] text-muted-foreground">{note}</p>
        {answered ? (
          <p className="mt-3 text-xs font-medium text-foreground" role="status">
            {answered === "accepted"
              ? "Offer applied - the new price shows on your next invoice."
              : "No problem - continuing with the cancellation."}
          </p>
        ) : (
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="rounded-md bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Take the offer
            </button>
            <button
              type="button"
              onClick={() => choose("declined")}
              className="rounded-md border border-border px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              No thanks, cancel
            </button>
          </div>
        )}
      </div>
    );
  }
);
WinbackOfferCard.displayName = "WinbackOfferCard";

export { WinbackOfferCard };
