"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Your arrival eSIM: data, validity and the moment it turns on. */
export interface ArrivalSimCardRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onActivate"> {
  dataLabel?: string;
  validityLabel?: string;
  onActivate?: () => void;
}

export const ArrivalSimCardRow = React.forwardRef<HTMLDivElement, ArrivalSimCardRowProps>(
  function ArrivalSimCardRow(
    {
      className,
      dataLabel = "5 GB",
      validityLabel = "7 days",
      onActivate,
      ...props
    },
    ref
  ) {
    const [active, setActive] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Arrival eSIM</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium",
              active ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {active ? "Live" : "Ready"}
          </span>
        </div>
        <dl className="mt-2 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Data</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">{dataLabel}</dd>
          </div>
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Valid</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">{validityLabel}</dd>
          </div>
        </dl>
        {!active ? (
          <button
            type="button"
            onClick={() => {
              setActive(true);
              onActivate?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Activate on landing
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Live. Data works from touchdown, {validityLabel} from now.
          </p>
        )}
      </div>
    );
  }
);

export default ArrivalSimCardRow;
