"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon } from "../lib/icons";

export interface WaitlistOfferBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClaim"> {
  slotLabel?: string;
  expiresLabel?: string;
  positionLabel?: string;
  onClaim?: () => void;
  onPass?: () => void;
}

const WaitlistOfferBanner = React.forwardRef<HTMLDivElement, WaitlistOfferBannerProps>(
  (
    {
      className,
      slotLabel = "Tomorrow 11:00 AM with Meena",
      expiresLabel = "Held for 15 minutes",
      positionLabel = "You were 2nd on the waitlist",
      onClaim,
      onPass,
      ...props
    },
    ref
  ) => {
    const [answered, setAnswered] = React.useState<"claimed" | "passed" | null>(null);
    const choose = (a: "claimed" | "passed") => {
      setAnswered(a);
      if (a === "claimed") onClaim?.();
      else onPass?.();
    };
    return (
      <div
        ref={ref}
        role="status"
        className={cn(
          "w-full max-w-full rounded-md border p-3 sm:p-4",
          answered === "claimed" ? "border-success/50 bg-success/5" : "border-primary/40 bg-primary/5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {answered ? (
          <p className="text-sm text-foreground">
            {answered === "claimed"
              ? "The slot is yours - check your bookings for the confirmation."
              : "Passed. We'll offer it to the next person on the list."}
          </p>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-foreground">A spot opened: {slotLabel}</span>
              <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <ClockIcon className="h-3 w-3" aria-hidden />
                {positionLabel} - {expiresLabel}
              </span>
            </span>
            <button
              type="button"
              onClick={() => choose("claimed")}
              className="shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Claim it
            </button>
            <button
              type="button"
              onClick={() => choose("passed")}
              className="shrink-0 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              Pass
            </button>
          </div>
        )}
      </div>
    );
  }
);
WaitlistOfferBanner.displayName = "WaitlistOfferBanner";

export { WaitlistOfferBanner };
