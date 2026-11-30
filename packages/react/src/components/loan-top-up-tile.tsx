"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A top-up offer on a well-serviced loan, priced against the outstanding. */
export interface LoanTopUpTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApply"> {
  offerLabel?: string;
  rateLabel?: string;
  outstandingLabel?: string;
  emiAddLabel?: string;
  onApply?: () => void;
}

export const LoanTopUpTile = React.forwardRef<HTMLDivElement, LoanTopUpTileProps>(
  function LoanTopUpTile(
    {
      className,
      offerLabel = "Rs 6,00,000",
      rateLabel = "9.35%",
      outstandingLabel = "Rs 31.9 lakh",
      emiAddLabel = "Rs 5,900",
      onApply,
      ...props
    },
    ref
  ) {
    const [state, setState] = React.useState<"idle" | "applied" | "declined">("idle");

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-primary/40 bg-primary/10 p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Pre-approved top-up</p>
        <p className="mt-1 font-serif text-2xl text-foreground tabular-nums">{offerLabel}</p>
        <p className="mt-1 text-xs text-muted-foreground tabular-nums">
          at {rateLabel} on top of your {outstandingLabel} outstanding. Adds about {emiAddLabel} to the EMI.
        </p>
        {state === "idle" ? (
          <div className="mt-3 flex gap-2 border-t border-dashed border-border pt-2">
            <button
              type="button"
              onClick={() => {
                setState("applied");
                onApply?.();
              }}
              className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
            >
              Apply in 2 steps
            </button>
            <button
              type="button"
              onClick={() => setState("declined")}
              className="rounded-md border border-border bg-transparent px-3 py-1.5 text-xs text-muted-foreground hover:border-primary/50"
            >
              Not now
            </button>
          </div>
        ) : (
          <p className="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground" role="status">
            {state === "applied" ? "Application started; no fresh paperwork needed." : "Offer kept on file for 30 days."}
          </p>
        )}
      </div>
    );
  }
);

export default LoanTopUpTile;
