"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { XSmallIcon } from "../lib/select-shared";

export interface CheckInReminderBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  flightNumber?: string;
  /** e.g. "Check-in closes in 4 h". */
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

/** Check-in reminder banner: nudge to check in with a deadline line and action. */
export const CheckInReminderBanner = React.forwardRef<HTMLDivElement, CheckInReminderBannerProps>(function CheckInReminderBanner(
  { className, flightNumber, message, actionLabel = "Check in", onAction, onDismiss, ...props }, ref
) {
  return (
    <div ref={ref} role="status" className={cn("flex w-full max-w-md items-center gap-3 rounded-xl border border-primary/40 bg-primary/5 px-4 py-3", className)} {...props}>
      <div className="min-w-0 flex-1">
        {flightNumber && <p className="text-xs font-semibold tabular-nums text-primary">{flightNumber}</p>}
        <p className="text-sm text-foreground">{message}</p>
      </div>
      {onAction && (
        <button type="button" onClick={onAction} className={cn("shrink-0 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}>
          {actionLabel}
        </button>
      )}
      {onDismiss && (
        <button type="button" aria-label="Dismiss reminder" onClick={onDismiss} className={cn("flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none", FOCUS_RING)}>
          <XSmallIcon size={11} />
        </button>
      )}
    </div>
  );
});
