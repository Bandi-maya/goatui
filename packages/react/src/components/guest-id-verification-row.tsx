"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Whether the guest's identity check has cleared. */
export interface GuestIdVerificationRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReview"> {
  guestName?: string;
  idLabel?: string;
  onReview?: () => void;
}

export const GuestIdVerificationRow = React.forwardRef<HTMLDivElement, GuestIdVerificationRowProps>(
  function GuestIdVerificationRow(
    {
      className,
      guestName = "Sample Guest",
      idLabel = "Government ID on file",
      onReview,
      ...props
    },
    ref
  ) {
    const [verified, setVerified] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{guestName}</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              verified ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
            )}
          >
            {verified ? "ID verified" : "Pending review"}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{idLabel}.</p>
        {!verified && (
          <button
            type="button"
            onClick={() => {
              setVerified(true);
              onReview?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Mark reviewed
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {verified
            ? "Verified. The deposit hold can lift."
            : "Review the ID before handing over the code."}
        </p>
      </div>
    );
  }
);

export default GuestIdVerificationRow;
