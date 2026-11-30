"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StLock } from "./states-shared";

export interface AccountLockedCardProps {
  /** Human-readable unlock time or duration. */
  unlockEta?: string;
  reason?: string;
  supportHref?: string;
  onRetry?: () => void;
  className?: string;
}

const AccountLockedCard = React.forwardRef<HTMLDivElement, AccountLockedCardProps>(
  (
    {
      unlockEta = "Try again in 15 minutes",
      reason = "Too many failed sign-in attempts.",
      supportHref,
      onRetry,
      className,
    },
    ref,
  ) => (
    <div
      ref={ref}
      role="alert"
      className={cn("flex flex-col items-center rounded-xl border border-border bg-card px-6 py-8 text-center", className)}
    >
      <span className="rounded-full bg-muted p-3 text-muted-foreground"><StLock width={22} height={22} /></span>
      <h3 className="mt-4 text-sm font-semibold text-foreground">Account temporarily locked</h3>
      <p className="mt-1 max-w-xs text-xs text-muted-foreground">{reason}</p>
      {unlockEta ? (
        <p className="mt-3 rounded-full bg-muted px-3 py-1 text-[11px] font-medium text-muted-foreground">{unlockEta}</p>
      ) : null}
      <div className="mt-4 flex items-center gap-3 text-xs">
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-md bg-primary px-3 py-1.5 font-medium text-primary-foreground hover:opacity-90"
          >
            Try again
          </button>
        ) : null}
        {supportHref ? (
          <a href={supportHref} className="font-medium text-foreground underline underline-offset-2 hover:opacity-80">
            Contact support
          </a>
        ) : null}
      </div>
    </div>
  ),
);
AccountLockedCard.displayName = "AccountLockedCard";
export { AccountLockedCard };
