"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { XSmallIcon } from "../lib/select-shared";

export interface OutOfOfficeBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDismiss"> {
  /** Preformatted range, e.g. "12-20 Jun". */
  range?: string;
  /** Preformatted return date, e.g. "Mon 23 Jun". */
  returnDate?: string;
  /** Person covering, if any. */
  delegate?: string;
  onDismiss?: () => void;
}

/** Out of office banner with the away range, return date and optional delegate. */
export const OutOfOfficeBanner = React.forwardRef<HTMLDivElement, OutOfOfficeBannerProps>(function OutOfOfficeBanner(
  { className, range = "12-20 Jun", returnDate = "Mon 23 Jun", delegate, onDismiss, ...props }, ref
) {
  return (
    <div
      ref={ref}
      role="status"
      className={cn("flex w-full items-center gap-3 rounded-xl border border-warning/40 bg-warning/10 px-4 py-3", className)}
      {...props}
    >
      <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-warning" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" strokeLinecap="round" />
      </svg>
      <p className="min-w-0 flex-1 text-sm text-foreground">
        <span className="font-medium">Out of office {range}.</span>{" "}
        <span className="text-muted-foreground">
          Back {returnDate}
          {delegate ? ` · ${delegate} is covering` : ""}
        </span>
      </p>
      {onDismiss && (
        <button type="button" aria-label="Dismiss" onClick={onDismiss} className={cn("shrink-0 rounded-md p-1 text-muted-foreground hover:text-foreground", FOCUS_RING)}>
          <XSmallIcon size={12} />
        </button>
      )}
    </div>
  );
});
