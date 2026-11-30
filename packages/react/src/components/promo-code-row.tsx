"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

export interface PromoCodeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onSubmit"> {
  code?: string;
  onCodeChange?: (code: string) => void;
  /** Set after a successful apply, e.g. "20% off applied". */
  appliedLabel?: string;
  onApply?: () => void;
  onRemoveApplied?: () => void;
}

/** Promo code row: code entry with apply, or the applied state with remove. */
export const PromoCodeRow = React.forwardRef<HTMLDivElement, PromoCodeRowProps>(function PromoCodeRow(
  { className, code, onCodeChange, appliedLabel, onApply, onRemoveApplied, ...props }, ref
) {
  if (appliedLabel) {
    return (
      <div ref={ref} className={cn("flex w-full max-w-sm items-center gap-2 rounded-lg border border-success/40 bg-success/5 px-3.5 py-2.5", className)} {...props}>
        <TickIcon size={12} className="shrink-0 text-success" />
        <p className="min-w-0 flex-1 truncate text-sm text-foreground">{appliedLabel}</p>
        {onRemoveApplied && (
          <button type="button" onClick={onRemoveApplied} className={cn("shrink-0 rounded text-xs font-medium text-muted-foreground", FOCUS_RING)}>
            Remove
          </button>
        )}
      </div>
    );
  }
  return (
    <div ref={ref} className={cn("flex w-full max-w-sm gap-2", className)} {...props}>
      <input
        aria-label="Promo code"
        value={code}
        onChange={(e) => onCodeChange?.(e.target.value)}
        placeholder="Promo code"
        className="min-w-0 flex-1 rounded-md border border-border bg-card px-3 py-1.5 text-sm uppercase tracking-wide text-foreground outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
      />
      <button
        type="button"
        onClick={onApply}
        disabled={!code}
        className={cn("shrink-0 rounded-md bg-primary px-3.5 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 ease-out active:scale-95 disabled:opacity-40 motion-reduce:transition-none", FOCUS_RING)}
      >
        Apply
      </button>
    </div>
  );
});
