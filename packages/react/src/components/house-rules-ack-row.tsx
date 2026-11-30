"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The guest ticks the box before the booking goes through. */
export interface HouseRulesAckRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAcknowledge"> {
  rulesLabel?: string;
  onAcknowledge?: (agreed: boolean) => void;
}

export const HouseRulesAckRow = React.forwardRef<HTMLDivElement, HouseRulesAckRowProps>(
  function HouseRulesAckRow(
    {
      className,
      rulesLabel = "No smoking, no parties, pets on request",
      onAcknowledge,
      ...props
    },
    ref
  ) {
    const [agreed, setAgreed] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">House rules</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{rulesLabel}.</p>
        <label className="mt-3 flex items-center gap-2 text-xs text-foreground">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              onAcknowledge?.(e.target.checked);
            }}
            className="h-4 w-4 rounded border-border accent-[var(--primary)]"
          />
          I have read and agree to the house rules
        </label>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {agreed
            ? "Agreed. The booking request can go through."
            : "The booking waits until the guest agrees."}
        </p>
      </div>
    );
  }
);

export default HouseRulesAckRow;
