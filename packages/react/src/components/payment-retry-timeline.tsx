"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon, XIcon } from "../lib/icons";

export interface RetryAttempt {
  id: string;
  label: string;
  state: "failed" | "scheduled";
}

export interface PaymentRetryTimelineProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAction"> {
  amountLabel?: string;
  attempts?: RetryAttempt[];
  cancelLabel?: string;
  onAction?: () => void;
}

const DEFAULT_ATTEMPTS: RetryAttempt[] = [
  { id: "rt-1", label: "26 Nov - card declined", state: "failed" },
  { id: "rt-2", label: "29 Nov - card declined", state: "failed" },
  { id: "rt-3", label: "2 Dec - final retry", state: "scheduled" },
];

const PaymentRetryTimeline = React.forwardRef<HTMLDivElement, PaymentRetryTimelineProps>(
  (
    {
      className,
      amountLabel = "Rs 999",
      attempts = DEFAULT_ATTEMPTS,
      cancelLabel = "The subscription pauses if the final retry fails.",
      onAction,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-serif text-lg text-foreground">Retry schedule</h3>
        <span className="text-[11px] tabular-nums text-muted-foreground">{amountLabel} due</span>
      </div>
      <ol className="mt-3 space-y-0">
        {attempts.map((a, i) => (
          <li key={a.id} className="relative flex gap-2.5 pb-3 last:pb-0">
            {i < attempts.length - 1 ? (
              <span aria-hidden className="absolute left-[7px] top-4 h-full w-px bg-border" />
            ) : null}
            <span
              className={cn(
                "relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                a.state === "failed" ? "bg-destructive/10 text-destructive" : "bg-warning/10 text-warning"
              )}
            >
              {a.state === "failed" ? (
                <XIcon className="h-2.5 w-2.5" aria-hidden />
              ) : (
                <ClockIcon className="h-2.5 w-2.5" aria-hidden />
              )}
            </span>
            <span className={cn("text-sm", a.state === "scheduled" ? "font-medium text-foreground" : "text-muted-foreground")}>
              {a.label}
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-border pt-3">
        <p className="min-w-0 flex-1 text-[11px] text-muted-foreground">{cancelLabel}</p>
        <button
          type="button"
          onClick={onAction}
          className="shrink-0 rounded-md bg-primary px-2.5 py-1.5 text-[11px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Pay now
        </button>
      </div>
    </div>
  )
);
PaymentRetryTimeline.displayName = "PaymentRetryTimeline";

export { PaymentRetryTimeline };
