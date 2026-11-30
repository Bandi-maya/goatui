"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

/** Table-side call-the-server row; confirms inline after tapping. */
export interface CallServerRowProps extends React.HTMLAttributes<HTMLDivElement> {
  tableNumber?: string;
  reason?: string;
}

export const CallServerRow = React.forwardRef<HTMLDivElement, CallServerRowProps>(
  function CallServerRow(
    { className, tableNumber = "T-12", reason = "Need anything at your table?", ...props },
    ref
  ) {
    const [called, setCalled] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
          aria-hidden="true"
        >
          <BellIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">{reason}</p>
          <p className="text-xs text-muted-foreground">Table {tableNumber}</p>
        </div>
        {called ? (
          <span role="status" className="shrink-0 text-xs font-medium text-success">
            Server is on the way
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setCalled(true)}
            className="shrink-0 rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Call server
          </button>
        )}
      </div>
    );
  }
);

export default CallServerRow;
