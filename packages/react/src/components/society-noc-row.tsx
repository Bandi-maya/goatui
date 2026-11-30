"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FileIcon } from "../lib/icons";

/** The society NOC the movers will be asked for at the gate. */
export interface SocietyNocRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApply"> {
  societyName?: string;
  statusLabel?: string;
  feeLabel?: string;
  onApply?: () => void;
}

export const SocietyNocRow = React.forwardRef<HTMLDivElement, SocietyNocRowProps>(
  function SocietyNocRow(
    {
      className,
      societyName = "Sample Heights Owners Association",
      statusLabel = "not applied",
      feeLabel = "Rs 500",
      onApply,
      ...props
    },
    ref
  ) {
    const [applied, setApplied] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <FileIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">Move-out NOC, {societyName}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {applied ? (
              <span className="text-success" role="status">Applied. Certificate usually issues in 2 working days.</span>
            ) : (
              <>Status: {statusLabel}. Fee {feeLabel}. Movers are turned away at the gate without it.</>
            )}
          </p>
        </div>
        {applied ? null : (
          <button
            type="button"
            onClick={() => {
              setApplied(true);
              onApply?.();
            }}
            className="shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Apply
          </button>
        )}
      </div>
    );
  }
);

export default SocietyNocRow;
