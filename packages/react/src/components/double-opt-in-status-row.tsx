"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Signed up is not confirmed. Chase the stragglers once. */
export interface DoubleOptInStatusRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onResend"> {
  confirmedPct?: number;
  pendingLabel?: string;
  onResend?: () => void;
}

export const DoubleOptInStatusRow = React.forwardRef<HTMLDivElement, DoubleOptInStatusRowProps>(
  function DoubleOptInStatusRow(
    {
      className,
      confirmedPct = 88,
      pendingLabel = "512 still unconfirmed",
      onResend,
      ...props
    },
    ref
  ) {
    const [resent, setResent] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Confirmations</p>
          <span className="text-sm font-semibold tabular-nums text-foreground">{confirmedPct}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={confirmedPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Confirmed ${confirmedPct} percent`}
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div className="h-full rounded-full bg-primary transition-[width] motion-reduce:transition-none" style={{ width: `${confirmedPct}%` }} />
        </div>
        <p className="mt-1.5 text-xs tabular-nums text-muted-foreground">{pendingLabel}.</p>
        {!resent && (
          <button
            type="button"
            onClick={() => {
              setResent(true);
              onResend?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Resend confirmations
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {resent
            ? "Resent once. After that, let them go."
            : "One resend is fair. Two is spam."}
        </p>
      </div>
    );
  }
);

export default DoubleOptInStatusRow;
