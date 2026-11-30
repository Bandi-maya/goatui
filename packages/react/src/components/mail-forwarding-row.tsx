"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

/** Mail forwarding between the old and new address, with its window. */
export interface MailForwardingRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onExtend"> {
  fromArea?: string;
  toArea?: string;
  windowLabel?: string;
  onExtend?: () => void;
}

export const MailForwardingRow = React.forwardRef<HTMLDivElement, MailForwardingRowProps>(
  function MailForwardingRow(
    {
      className,
      fromArea = "Madhapur, Hyderabad 500081",
      toArea = "HSR Layout, Bengaluru 560102",
      windowLabel = "1 Jan - 31 Mar 2027",
      onExtend,
      ...props
    },
    ref
  ) {
    const [extended, setExtended] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          <p className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">Mail forwarding active</p>
          <span className="shrink-0 rounded-full bg-success/10 px-2 py-0.5 text-xs text-success tabular-nums">
            {extended ? "extended to 30 Jun" : windowLabel}
          </span>
        </div>
        <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-muted-foreground">
          <span className="truncate">{fromArea}</span>
          <ArrowRightIcon className="h-3 w-3 shrink-0" />
          <span className="truncate">{toArea}</span>
        </p>
        <div className="mt-2 flex items-center gap-2 border-t border-dashed border-border pt-2">
          <p className="text-xs text-muted-foreground">Banks and couriers still find you while addresses catch up.</p>
          {extended ? null : (
            <button
              type="button"
              onClick={() => {
                setExtended(true);
                onExtend?.();
              }}
              className="ml-auto shrink-0 rounded-md border border-border bg-transparent px-2.5 py-1 text-xs text-muted-foreground hover:border-primary/50"
            >
              Extend 3 months
            </button>
          )}
        </div>
      </div>
    );
  }
);

export default MailForwardingRow;
