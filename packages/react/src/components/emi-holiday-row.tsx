"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon } from "../lib/icons";

/** Defer one EMI, with the true cost shown before the customer decides. */
export interface EmiHolidayRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRequest"> {
  emiLabel?: string;
  costLabel?: string;
  tenureAddLabel?: string;
  onRequest?: () => void;
}

export const EmiHolidayRow = React.forwardRef<HTMLDivElement, EmiHolidayRowProps>(
  function EmiHolidayRow(
    {
      className,
      emiLabel = "Rs 24,300",
      costLabel = "Rs 16,200",
      tenureAddLabel = "1 month",
      onRequest,
      ...props
    },
    ref
  ) {
    const [state, setState] = React.useState<"idle" | "requested">("idle");

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-start gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warning/10 text-warning">
          <ClockIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">Skip this month's EMI?</p>
          <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
            The {emiLabel} EMI moves to the end. Interest of {costLabel} still accrues and tenure grows by{" "}
            {tenureAddLabel}.
          </p>
          {state === "requested" ? (
            <p className="mt-1 text-xs text-success" role="status">Deferment requested; confirmation by SMS.</p>
          ) : null}
        </div>
        {state === "idle" ? (
          <button
            type="button"
            onClick={() => {
              setState("requested");
              onRequest?.();
            }}
            className="shrink-0 rounded-md border border-border bg-transparent px-2.5 py-1.5 text-xs text-muted-foreground hover:border-warning/60"
          >
            Request
          </button>
        ) : null}
      </div>
    );
  }
);

export default EmiHolidayRow;
